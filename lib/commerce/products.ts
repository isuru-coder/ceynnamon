import { hasSupabaseEnv } from "@/lib/env";
import { products as fallbackProducts, type Product as FallbackProduct } from "@/lib/catalog";
import {
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  type ProductWithRelations
} from "@/lib/supabase/queries";
import type { StorefrontProduct } from "@/lib/commerce/types";

const fallbackPrices: Record<string, number | null> = {
  "ceylon-cinnamon-sticks": 18,
  "ceylon-cinnamon-powder": 14,
  "cinnamon-leaf-oil": 22,
  "cinnamon-feathering": null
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

function productImageUrl(product: ProductWithRelations) {
  const primaryImage =
    product.images.find((image) => image.is_primary) ?? product.images[0];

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

function mapSupabaseProduct(product: ProductWithRelations): StorefrontProduct {
  const primaryImage = product.images.find((image) => image.is_primary) ?? product.images[0];

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    category: product.category?.name ?? "Ceylon cinnamon",
    shortDescription: product.short_description,
    description: product.description,
    productType: product.product_type,
    price: product.price,
    currency: product.currency,
    displayPrice: formatPrice(product.price, product.currency),
    badge: product.is_featured ? "Featured" : undefined,
    weight: product.weight,
    stockQuantity: product.stock_quantity,
    moq: product.moq,
    origin: product.origin,
    grade: product.grade,
    isFeatured: product.is_featured,
    image: productImageUrl(product),
    imageAlt: primaryImage?.alt_text ?? product.name,
    imagePosition: "62% center",
    notes: [
      product.origin,
      product.grade ?? "Premium Ceylon lot",
      product.weight ?? "Packed to order"
    ],
    uses:
      product.product_type === "bulk"
        ? ["Tea blends", "Extract production", "Spice milling", "Food-service supply"]
        : ["Tea and coffee", "Cooking", "Baking", "Wellness rituals"],
    specs: [
      { label: "Origin", value: product.origin },
      { label: "Grade", value: product.grade ?? "Premium Ceylon cinnamon" },
      { label: "Pack size", value: product.weight ?? "Available by request" },
      {
        label: "Minimum order",
        value: product.moq ? `${product.moq} units` : "Retail single pack"
      }
    ]
  };
}

function mapFallbackProduct(product: FallbackProduct): StorefrontProduct {
  const price = fallbackPrices[product.slug] ?? null;

  return {
    id: product.slug,
    name: product.name,
    slug: product.slug,
    category: product.category,
    shortDescription: product.description,
    description: product.longDescription,
    productType: product.slug === "cinnamon-feathering" ? "bulk" : "both",
    price,
    currency: "USD",
    displayPrice: product.price,
    badge: product.badge,
    weight: product.size,
    stockQuantity: product.slug === "cinnamon-feathering" ? 0 : 100,
    moq: product.slug === "cinnamon-feathering" ? 25 : null,
    origin: "Sri Lanka",
    grade: product.specs.find((spec) => spec.label === "Grade")?.value ?? null,
    isFeatured: true,
    image: product.image,
    imageAlt: product.name,
    imagePosition: product.imagePosition,
    notes: product.notes,
    uses: product.uses,
    specs: product.specs
  };
}

export async function getStorefrontProducts() {
  if (!hasSupabaseEnv()) {
    return fallbackProducts.map(mapFallbackProduct);
  }

  try {
    return (await getProducts()).map(mapSupabaseProduct);
  } catch {
    return fallbackProducts.map(mapFallbackProduct);
  }
}

export async function getFeaturedStorefrontProducts() {
  if (!hasSupabaseEnv()) {
    return fallbackProducts.map(mapFallbackProduct);
  }

  try {
    return (await getFeaturedProducts()).map(mapSupabaseProduct);
  } catch {
    return fallbackProducts.map(mapFallbackProduct);
  }
}

export async function getStorefrontProductBySlug(slug: string) {
  if (!hasSupabaseEnv()) {
    const product = fallbackProducts.find((item) => item.slug === slug);
    return product ? mapFallbackProduct(product) : null;
  }

  try {
    return mapSupabaseProduct(await getProductBySlug(slug));
  } catch {
    const product = fallbackProducts.find((item) => item.slug === slug);
    return product ? mapFallbackProduct(product) : null;
  }
}

export async function getStorefrontProductSlugs() {
  const products = await getStorefrontProducts();
  return products.map((product) => product.slug);
}
