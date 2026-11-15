const configuredStoreUrl = process.env.NEXT_PUBLIC_SHOPIFY_STORE_URL?.trim();

export const shopifyStoreUrl = (configuredStoreUrl || "https://shop.ceynavera.com").replace(
  /\/$/,
  ""
);

export const shopifyCollectionUrl = `${shopifyStoreUrl}/collections/all`;

export function shopifyProductUrl(slug: string) {
  return `${shopifyStoreUrl}/search?q=${encodeURIComponent(slug.replaceAll("-", " "))}`;
}
