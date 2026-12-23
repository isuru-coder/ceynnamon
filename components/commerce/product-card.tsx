import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { StorefrontProduct } from "@/lib/commerce/types";
import { shopifyProductUrl } from "@/lib/shopify";

export function ProductCard({ product }: { product: StorefrontProduct }) {
  const href = `/shop/${product.slug}`;
  return (
    <article className="portfolio-card">
      <Link href={href} className="portfolio-photo" aria-label={`Explore ${product.name}`}>
        <Image src={product.image} alt={product.imageAlt} fill style={{objectPosition: product.imagePosition}} sizes="(min-width: 1024px) 24vw, (min-width: 600px) 48vw, 100vw" />
        {product.badge && <span>{product.badge}</span>}
      </Link>
      <div className="portfolio-info"><p className="portfolio-category">{product.category}</p>
        <h3><Link href={href}>{product.name}</Link></h3><p>{product.shortDescription}</p><small>{product.weight}</small>
        <div className="portfolio-links"><Link href={href}>Product details</Link>
          <a href={shopifyProductUrl(product.slug)} target="_blank" rel="noreferrer" aria-label={`Shop ${product.name} on Shopify`}><ShoppingBag size={15} /> Shop</a>
        </div>
      </div>
    </article>
  );
}
