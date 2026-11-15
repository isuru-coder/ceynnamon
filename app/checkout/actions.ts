"use server";

import { getSiteUrl, hasSupabaseAdminEnv } from "@/lib/env";
import { type CartItem, type CheckoutCustomer, type ShippingAddress } from "@/lib/commerce/types";
import {
  createPayPalOrder,
  hasPayPalEnv,
  isPayPalSupportedCurrency
} from "@/lib/paypal";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/lib/supabase/database.types";

export type CheckoutPayload = {
  customer: CheckoutCustomer;
  shippingAddress: ShippingAddress;
  items?: CartItem[];
  notes?: string;
};

export type CheckoutResult = {
  ok: boolean;
  orderNumber?: string;
  payPal?: {
    approvalUrl: string;
  };
  persisted?: boolean;
  message: string;
};

function createOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `CYN-${datePart}-${randomPart}`;
}

function clean(value: string) {
  return value.trim();
}

function validatePayload(payload: CheckoutPayload) {
  if (!clean(payload.customer.name) || !clean(payload.customer.email)) {
    return "Customer name and email are required.";
  }

  if (!clean(payload.customer.phone)) {
    return "A phone number is required for checkout.";
  }

  if (!clean(payload.shippingAddress.line1) || !clean(payload.shippingAddress.city)) {
    return "Shipping address and city are required.";
  }

  if (!clean(payload.shippingAddress.country)) {
    return "Shipping country is required.";
  }

  return null;
}

type CheckoutCartItem = {
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    short_description: string;
    product_type: "retail" | "bulk" | "both";
    price: number | null;
    currency: string;
    is_active: boolean;
  } | null;
};

export async function createCheckoutOrder(payload: CheckoutPayload): Promise<CheckoutResult> {
  const validationError = validatePayload(payload);

  if (validationError) {
    return {
      ok: false,
      message: validationError
    };
  }

  if (!hasPayPalEnv()) {
    return {
      ok: false,
      persisted: false,
      message:
        "PayPal is not configured. Add PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET before accepting retail payments."
    };
  }

  if (!hasSupabaseAdminEnv()) {
    return {
      ok: false,
      persisted: false,
      message:
        "Supabase admin access is not configured. Add SUPABASE_SERVICE_ROLE_KEY before creating paid orders."
    };
  }

  try {
    const authSupabase = await createClient();
    const {
      data: { user }
    } = await authSupabase.auth.getUser();

    if (!user) {
      return {
        ok: false,
        persisted: false,
        message: "Please sign in before checkout so your cart can be saved securely."
      };
    }

    const supabase = createAdminClient();

    const { data: cart, error: cartError } = await supabase
      .from("carts")
      .select(
        "id, items:cart_items(quantity, product:products(id, name, slug, short_description, product_type, price, currency, is_active))"
      )
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (cartError) {
      throw cartError;
    }

    const cartItems = ((cart?.items ?? []) as CheckoutCartItem[]).filter(
      (item): item is CheckoutCartItem & { product: NonNullable<CheckoutCartItem["product"]> } =>
        Boolean(item.product)
    );

    if (!cartItems.length) {
      return {
        ok: false,
        message: "Add at least one retail product before checkout."
      };
    }

    const invalidProduct = cartItems.find(
      (item) =>
        item.quantity < 1 ||
        !item.product.is_active ||
        item.product.product_type === "bulk" ||
        item.product.price === null
    );

    if (invalidProduct) {
      return {
        ok: false,
        message: "Bulk products cannot be paid online. Please request a bulk quote."
      };
    }

    const products = cartItems.map((item) => item.product);
    const quantities = new Map(
      cartItems.map((item) => [item.product.slug, item.quantity])
    );
    const currency = products[0]?.currency ?? "USD";
    const mixedCurrency = products.some((product) => product.currency !== currency);

    if (mixedCurrency) {
      return {
        ok: false,
        message: "All PayPal checkout items must use the same currency."
      };
    }

    if (!isPayPalSupportedCurrency(currency)) {
      return {
        ok: false,
        message:
          "This order currency is not supported by PayPal. Please use USD pricing for PayPal checkout."
      };
    }

    const orderNumber = createOrderNumber();
    const orderId = globalThis.crypto.randomUUID();
    const subtotal = products.reduce((total, product) => {
      const quantity = quantities.get(product.slug) ?? 0;
      return total + (product.price ?? 0) * quantity;
    }, 0);
    const shippingTotal = 0;
    const taxTotal = 0;
    const discountTotal = 0;
    const total = subtotal + shippingTotal + taxTotal - discountTotal;
    const siteUrl = getSiteUrl().replace(/\/$/, "");

    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      order_number: orderNumber,
      user_id: user.id,
      customer_name: clean(payload.customer.name),
      customer_email: clean(payload.customer.email),
      customer_phone: clean(payload.customer.phone),
      shipping_address: payload.shippingAddress as unknown as Json,
      billing_address: payload.shippingAddress as unknown as Json,
      status: "pending",
      currency,
      subtotal,
      shipping_total: shippingTotal,
      tax_total: taxTotal,
      discount_total: discountTotal,
      total,
      notes: payload.notes ? clean(payload.notes) : null,
      payment_provider: "paypal"
    } as never);

    if (orderError) {
      throw orderError;
    }

    const orderItems = products.map((product) => {
      const quantity = quantities.get(product.slug) ?? 1;
      const unitPrice = product.price ?? 0;

      return {
        id: globalThis.crypto.randomUUID(),
        order_id: orderId,
        product_id: product.id,
        product_name: product.name,
        product_slug: product.slug,
        quantity,
        unit_price: unitPrice,
        currency: product.currency,
        line_total: unitPrice * quantity
      };
    });

    const { error: orderItemsError } = await supabase
      .from("order_items")
      .insert(orderItems as never);

    if (orderItemsError) {
      throw orderItemsError;
    }

    const payPalOrder = await createPayPalOrder({
      orderId,
      orderNumber,
      currency,
      total,
      items: products.map((product) => ({
        name: product.name,
        slug: product.slug,
        quantity: quantities.get(product.slug) ?? 1,
        unitAmount: product.price ?? 0
      })),
      returnUrl: `${siteUrl}/checkout/success?order=${orderNumber}`,
      cancelUrl: `${siteUrl}/checkout/cancel?order=${orderNumber}`
    });

    const { error: paypalUpdateError } = await supabase
      .from("orders")
      .update({
        paypal_order_id: payPalOrder.id,
        paypal_status: payPalOrder.status,
        payment_provider: "paypal"
      } as never)
      .eq("id", orderId);

    if (paypalUpdateError) {
      throw paypalUpdateError;
    }

    return {
      ok: true,
      orderNumber,
      persisted: true,
      payPal: {
        approvalUrl: payPalOrder.approvalUrl
      },
      message: "Redirecting to PayPal Checkout."
    };
  } catch (error) {
    return {
      ok: false,
      persisted: false,
      message:
        error instanceof Error
          ? error.message
          : "PayPal checkout failed. Please try again or contact Ceynavera."
    };
  }
}
