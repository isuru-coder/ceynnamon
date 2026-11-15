import { products, type Product } from "@/lib/catalog";
import type { StorefrontProduct } from "@/lib/commerce/types";

function mapPortfolioProduct(product: Product): StorefrontProduct {
  return {
    id: product.slug,
    name: product.name,
    slug: product.slug,
    category: product.category,
    shortDescription: product.description,
    description: product.longDescription,
    productType: "retail",
    price: null,
    currency: "USD",
    displayPrice: product.price,
    badge: product.badge,
    weight: product.size,
    stockQuantity: 0,
    moq: null,
    origin: "Sri Lanka",
    grade: null,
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
  return products.map(mapPortfolioProduct);
}

export async function getFeaturedStorefrontProducts() {
  return products.map(mapPortfolioProduct);
}

export async function getStorefrontProductBySlug(slug: string) {
  const product = products.find((item) => item.slug === slug);
  return product ? mapPortfolioProduct(product) : null;
}

export async function getStorefrontProductSlugs() {
  return products.map((product) => product.slug);
}
