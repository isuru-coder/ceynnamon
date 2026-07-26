"use server";

import { getSiteUrl, hasSupabaseAdminEnv } from "@/lib/env";
import { type CartItem, type CheckoutCustomer, type ShippingAddress } from "@/lib/commerce/types";
import {
  createPayHereCheckoutHash,
  formatPayHereAmount,
  getPayHereConfig,
  hasPayHereEnv,
  type PayHereFormFields
} from "@/lib/payhere";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/database.types";

export type CheckoutPayload = {
  customer: CheckoutCustomer;
  shippingAddress: ShippingAddress;
  items: CartItem[];
  notes?: string;
};

export type CheckoutResult = {
  ok: boolean;
  orderNumber?: string;
  payHere?: {
    actionUrl: string;
    fields: PayHereFormFields;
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

function splitName(name: string) {
  const parts = clean(name).split(/\s+/);
  const firstName = parts[0] ?? "Customer";
  const lastName = parts.slice(1).join(" ") || firstName;

  return { firstName, lastName };
}

function validatePayload(payload: CheckoutPayload) {
  if (!payload.items.length) {
    return "Add at least one retail product before checkout.";
  }

  if (!clean(payload.customer.name) || !clean(payload.customer.email)) {
    return "Customer name and email are required.";
  }

  if (!clean(payload.customer.phone)) {
    return "A phone number is required for PayHere checkout.";
  }

  if (!clean(payload.shippingAddress.line1) || !clean(payload.shippingAddress.city)) {
    return "Shipping address and city are required.";
  }

  if (!clean(payload.shippingAddress.country)) {
    return "Shipping country is required.";
  }

  if (
    payload.items.some(
      (item) =>
        item.quantity < 1 ||
        item.product.price === null ||
        item.product.productType === "bulk"
    )
  ) {
    return "Only retail products with a valid price can be paid online.";
  }

  return null;
}

export async function createCheckoutOrder(payload: CheckoutPayload): Promise<CheckoutResult> {
  const validationError = validatePayload(payload);

  if (validationError) {
    return {
      ok: false,
      message: validationError
    };
  }

  if (!hasPayHereEnv()) {
    return {
      ok: false,
      persisted: false,
      message:
        "PayHere is not configured. Add PAYHERE_MERCHANT_ID and PAYHERE_MERCHANT_SECRET before accepting Sri Lankan online payments."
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
    const supabase = createAdminClient();
    const payHere = getPayHereConfig();
    const requestedSlugs = payload.items.map((item) => item.product.slug);
    const quantities = new Map(
      payload.items.map((item) => [item.product.slug, item.quantity])
    );

    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, name, slug, short_description, product_type, price, currency, is_active")
      .in("slug", requestedSlugs)
      .eq("is_active", true);

    if (productsError) {
      throw productsError;
    }

    if (!products || products.length !== requestedSlugs.length) {
      return {
        ok: false,
        message: "One or more cart products are no longer available."
      };
    }

    const invalidProduct = products.find(
      (product) => product.product_type === "bulk" || product.price === null
    );

    if (invalidProduct) {
      return {
        ok: false,
        message: "Bulk products cannot be paid online. Please request a bulk quote."
      };
    }

    const currency = products[0]?.currency ?? payHere.currency;
    const mixedCurrency = products.some((product) => product.currency !== currency);

    if (mixedCurrency) {
      return {
        ok: false,
        message: "All PayHere checkout items must use the same currency."
      };
    }

    if (!["LKR", "USD"].includes(currency)) {
      return {
        ok: false,
        message: "PayHere checkout supports LKR or USD retail orders."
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
    const formattedAmount = formatPayHereAmount(total);
    const { firstName, lastName } = splitName(payload.customer.name);
    const address = [payload.shippingAddress.line1, payload.shippingAddress.line2]
      .map(clean)
      .filter(Boolean)
      .join(", ");
    const siteUrl = getSiteUrl();

    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      order_number: orderNumber,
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
      payment_provider: "payhere"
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

    const hash = createPayHereCheckoutHash({
      merchantId: payHere.merchantId,
      orderId: orderNumber,
      amount: formattedAmount,
      currency,
      merchantSecret: payHere.merchantSecret
    });

    const fields: PayHereFormFields = {
      merchant_id: payHere.merchantId,
      return_url: `${siteUrl}/checkout/payhere/success?order=${orderNumber}`,
      cancel_url: `${siteUrl}/checkout/payhere/failed?order=${orderNumber}`,
      notify_url: `${siteUrl}/api/payhere/notify`,
      first_name: firstName,
      last_name: lastName,
      email: clean(payload.customer.email),
      phone: clean(payload.customer.phone),
      address,
      city: clean(payload.shippingAddress.city),
      country: clean(payload.shippingAddress.country),
      delivery_address: address,
      delivery_city: clean(payload.shippingAddress.city),
      delivery_country: clean(payload.shippingAddress.country),
      order_id: orderNumber,
      items: `Ceynnamon retail order ${orderNumber}`,
      currency,
      amount: formattedAmount,
      hash,
      custom_1: orderId,
      custom_2: "ceynnamon-retail"
    };

    products.forEach((product, index) => {
      const itemNumber = index + 1;
      fields[`item_name_${itemNumber}`] = product.name;
      fields[`item_number_${itemNumber}`] = product.slug;
      fields[`amount_${itemNumber}`] = formatPayHereAmount(product.price ?? 0);
      fields[`quantity_${itemNumber}`] = String(quantities.get(product.slug) ?? 1);
    });

    return {
      ok: true,
      orderNumber,
      persisted: true,
      payHere: {
        actionUrl: payHere.actionUrl,
        fields
      },
      message: "Redirecting to PayHere Checkout."
    };
  } catch (error) {
    return {
      ok: false,
      persisted: false,
      message:
        error instanceof Error
          ? error.message
          : "PayHere checkout failed. Please try again or contact Ceynnamon."
    };
  }
}
