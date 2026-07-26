"use server";

import { hasSupabaseEnv } from "@/lib/env";
import type { CartItem, CartProduct } from "@/lib/commerce/types";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/supabase/database.types";

type ProductWithImages = Tables<"products"> & {
  images?: Tables<"product_images">[];
};

type CartItemWithProduct = {
  quantity: number;
  product: ProductWithImages | null;
};

type CartProductValidationRow = Pick<
  Tables<"products">,
  "id" | "product_type" | "price" | "is_active"
>;

type ExistingCartItemRow = Pick<Tables<"cart_items">, "product_id" | "quantity">;

type CartResult = {
  authenticated: boolean;
  items: CartItem[];
  message?: string;
};

function formatPrice(price: number | null, currency: string) {
  if (price === null) {
    return "Bulk quote";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: price % 1 === 0 ? 0 : 2
  }).format(price);
}

function productImageUrl(product: ProductWithImages) {
  const primaryImage =
    product.images?.find((image) => image.is_primary) ?? product.images?.[0];

  if (!primaryImage) {
    return "/images/ceynnamon-hero.png";
  }

  if (primaryImage.storage_path.startsWith("http")) {
    return primaryImage.storage_path;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl) {
    return "/images/ceynnamon-hero.png";
  }

  return `${supabaseUrl}/storage/v1/object/public/product-images/${primaryImage.storage_path}`;
}

function toCartProduct(product: ProductWithImages): CartProduct {
  const primaryImage = product.images?.find((image) => image.is_primary) ?? product.images?.[0];

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    displayPrice: formatPrice(product.price, product.currency),
    price: product.price,
    currency: product.currency,
    weight: product.weight,
    image: productImageUrl(product),
    imageAlt: primaryImage?.alt_text ?? product.name,
    stockQuantity: product.stock_quantity,
    productType: product.product_type
  };
}

function mapCartItems(items: CartItemWithProduct[] = []): CartItem[] {
  return items
    .filter((item): item is CartItemWithProduct & { product: ProductWithImages } =>
      Boolean(item.product)
    )
    .map((item) => ({
      product: toCartProduct(item.product),
      quantity: item.quantity
    }));
}

function sanitizeCartItems(items: CartItem[]) {
  const quantities = new Map<string, number>();

  items.forEach((item) => {
    const productId = item.product.id;
    const quantity = Math.max(1, Math.floor(item.quantity));

    if (!productId || item.product.price === null || item.product.productType === "bulk") {
      return;
    }

    quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
  });

  return quantities;
}

async function getAuthenticatedUser() {
  if (!hasSupabaseEnv()) {
    return { supabase: null, userId: null };
  }

  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return {
    supabase,
    userId: user?.id ?? null
  };
}

async function getOrCreateCart(userId: string, currency = "USD") {
  const supabase = await createClient();
  const { data: existingCart, error: existingError } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existingError) {
    throw existingError;
  }

  if (existingCart) {
    return (existingCart as { id: string }).id;
  }

  const { data: cart, error } = await supabase
    .from("carts")
    .insert({ user_id: userId, currency } as never)
    .select("id")
    .single();

  if (error) {
    throw error;
  }

  return (cart as { id: string }).id;
}

export async function getAuthenticatedCartAction(): Promise<CartResult> {
  const { supabase, userId } = await getAuthenticatedUser();

  if (!supabase || !userId) {
    return { authenticated: false, items: [] };
  }

  const { data: cart, error } = await supabase
    .from("carts")
    .select("items:cart_items(quantity, product:products(*, images:product_images(*)))")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return { authenticated: true, items: [], message: error.message };
  }

  const typedCart = cart as { items?: CartItemWithProduct[] } | null;

  return {
    authenticated: true,
    items: mapCartItems(typedCart?.items ?? [])
  };
}

export async function mergeAuthenticatedCartAction(items: CartItem[]): Promise<CartResult> {
  const { supabase, userId } = await getAuthenticatedUser();

  if (!supabase || !userId) {
    return { authenticated: false, items };
  }

  const incomingQuantities = sanitizeCartItems(items);
  const currency = items[0]?.product.currency ?? "USD";
  const cartId = await getOrCreateCart(userId, currency);

  if (incomingQuantities.size) {
    const productIds = Array.from(incomingQuantities.keys());
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, product_type, price, is_active")
      .in("id", productIds)
      .eq("is_active", true);

    if (productsError) {
      throw productsError;
    }

    const typedProducts = (products ?? []) as CartProductValidationRow[];
    const retailProductIds = new Set(
      typedProducts
        .filter((product) => product.product_type !== "bulk" && product.price !== null)
        .map((product) => product.id)
    );

    const { data: existingItems, error: existingItemsError } = await supabase
      .from("cart_items")
      .select("product_id, quantity")
      .eq("cart_id", cartId)
      .in("product_id", productIds);

    if (existingItemsError) {
      throw existingItemsError;
    }

    const typedExistingItems = (existingItems ?? []) as ExistingCartItemRow[];
    const existingQuantities = new Map(
      typedExistingItems.map((item) => [item.product_id, item.quantity])
    );

    const rows = productIds
      .filter((productId) => retailProductIds.has(productId))
      .map((productId) => ({
        cart_id: cartId,
        product_id: productId,
        quantity: (existingQuantities.get(productId) ?? 0) + (incomingQuantities.get(productId) ?? 0)
      }));

    if (rows.length) {
      const { error } = await supabase
        .from("cart_items")
        .upsert(rows as never, { onConflict: "cart_id,product_id" });

      if (error) {
        throw error;
      }
    }
  }

  return getAuthenticatedCartAction();
}

export async function replaceAuthenticatedCartAction(items: CartItem[]): Promise<CartResult> {
  const { supabase, userId } = await getAuthenticatedUser();

  if (!supabase || !userId) {
    return { authenticated: false, items };
  }

  const quantities = sanitizeCartItems(items);
  const currency = items[0]?.product.currency ?? "USD";
  const cartId = await getOrCreateCart(userId, currency);

  const { error: deleteError } = await supabase
    .from("cart_items")
    .delete()
    .eq("cart_id", cartId);

  if (deleteError) {
    throw deleteError;
  }

  if (quantities.size) {
    const productIds = Array.from(quantities.keys());
    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, product_type, price, is_active")
      .in("id", productIds)
      .eq("is_active", true);

    if (productsError) {
      throw productsError;
    }

    const typedProducts = (products ?? []) as CartProductValidationRow[];
    const retailProductIds = new Set(
      typedProducts
        .filter((product) => product.product_type !== "bulk" && product.price !== null)
        .map((product) => product.id)
    );

    const rows = productIds
      .filter((productId) => retailProductIds.has(productId))
      .map((productId) => ({
        cart_id: cartId,
        product_id: productId,
        quantity: quantities.get(productId) ?? 1
      }));

    if (rows.length) {
      const { error } = await supabase.from("cart_items").insert(rows as never);

      if (error) {
        throw error;
      }
    }
  }

  return getAuthenticatedCartAction();
}
