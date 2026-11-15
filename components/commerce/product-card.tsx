"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { revealItem } from "@/lib/animation";
import type { StorefrontProduct } from "@/lib/commerce/types";
import { shopifyProductUrl } from "@/lib/shopify";

export function ProductCard({ product }: { product: StorefrontProduct }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      variants={revealItem}
      whileHover={prefersReducedMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-cinnamon-100 bg-white shadow-[0_18px_55px_rgba(73,42,24,0.07)] transition-shadow hover:shadow-[0_24px_70px_rgba(73,42,24,0.13)]"
    >
      <Link href={`/shop/${product.slug}`} className="block shrink-0">
        <div className="relative aspect-[4/4.25] overflow-hidden bg-[#efe1cf]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            className="object-cover transition duration-1000 ease-out group-hover:scale-[1.035]"
            style={{ objectPosition: product.imagePosition }}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cinnamon-900/10 via-transparent to-white/5" />
          {product.badge ? (
            <Badge className="absolute left-4 top-4 border-white/70 bg-white/85 text-cinnamon-800 shadow-sm backdrop-blur">
              {product.badge}
            </Badge>
          ) : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-cinnamon-500">{product.category}</p>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="mt-3 font-display text-[1.7rem] leading-[1.05] text-cinnamon-900 transition group-hover:text-cinnamon-600">
            {product.name}
          </h3>
        </Link>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{product.shortDescription}</p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-700">{product.weight}</p>
        <div className="mt-auto grid gap-2 pt-6">
          <Button asChild className="w-full rounded-full">
            <a href={shopifyProductUrl(product.slug)} target="_blank" rel="noreferrer">
              Shop on Shopify <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button asChild className="w-full rounded-full" variant="ghost">
            <Link href={`/shop/${product.slug}`}>View product story <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
