export const DEFAULT_PRODUCT_IMAGE = "/images/ceylon-cinnamon-spices.jpg";

export const productImageDefaults: Record<
  string,
  { src: string; position: string; alt: string }
> = {
  "ceylon-cinnamon-sticks": {
    src: "/images/ceynnamon-cinnamon-sticks-pack.png",
    position: "center",
    alt: "Ceynavera premium Ceylon cinnamon sticks pack with Sri Lankan cinnamon quills"
  },
  "ceylon-cinnamon-powder": {
    src: "/images/ceylon-cinnamon-powder.jpg",
    position: "center",
    alt: "Ceylon cinnamon powder in a bowl"
  },
  "cinnamon-leaf-oil": {
    src: "/images/cinnamon-leaf-oil.jpg",
    position: "center",
    alt: "Cinnamon leaf oil bottle"
  },
  "cinnamon-feathering": {
    src: "/images/sri-lanka-cinnamon-peeling.jpg",
    position: "52% center",
    alt: "Sri Lankan cinnamon bark being peeled for Ceylon cinnamon production"
  }
};

export function getProductImageDefaults(slug?: string | null) {
  return slug ? productImageDefaults[slug] : undefined;
}

export function resolveProductImageUrl(
  storagePath: string | null | undefined,
  productSlug?: string | null
) {
  const fallback = getProductImageDefaults(productSlug)?.src ?? DEFAULT_PRODUCT_IMAGE;

  if (!storagePath) {
    return fallback;
  }

  if (storagePath.startsWith("/") || storagePath.startsWith("http")) {
    return storagePath;
  }

  if (storagePath === "ceynnamon-hero.png") {
    return fallback;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    ?.trim()
    .replace(/\/rest\/v1\/?$/, "")
    .replace(/\/$/, "");

  if (!supabaseUrl) {
    return fallback;
  }

  return `${supabaseUrl}/storage/v1/object/public/product-images/${storagePath}`;
}
