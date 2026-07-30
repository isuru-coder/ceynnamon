"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AddToCartButton } from "@/components/commerce/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { revealItem } from "@/lib/animation";
import type { StorefrontProduct } from "@/lib/commerce/types";

export function ProductCard({ product }: { product: StorefrontProduct }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      variants={revealItem}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -7,
              boxShadow: "0 24px 60px rgba(66, 35, 26, 0.12)",
            }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-cinnamon-100 bg-white shadow-sm transition-colors duration-300 hover:border-gold-300"
    >
      <Link href={`/shop/${product.slug}`} className="block shrink-0">
        <div className="relative aspect-[4/3] overflow-hidden bg-cinnamon-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
            style={{ objectPosition: product.imagePosition }}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          />
          {product.badge ? (
            <Badge className="absolute left-4 top-4 border-gold-300/70 bg-white/90 text-cinnamon-800 shadow-sm">
              {product.badge}
            </Badge>
          ) : null}
        </div>
      </Link>
      <CardContent className="flex min-h-[340px] flex-1 flex-col p-5">
        <div className="grid min-h-10 grid-cols-[1fr_auto] items-start gap-3">
          <p className="line-clamp-2 min-h-10 text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">
            {product.category}
          </p>
          <p className="whitespace-nowrap rounded-full bg-cinnamon-50 px-3 py-1 text-sm font-semibold text-cinnamon-800">
            {product.displayPrice}
          </p>
        </div>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="line-clamp-2 mt-3 min-h-[3.75rem] font-display text-2xl leading-tight text-cinnamon-900 transition group-hover:text-cinnamon-700">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-3 mt-3 min-h-[4.5rem] text-sm leading-6 text-muted-foreground">
          {product.shortDescription}
        </p>
        <div className="mt-auto grid gap-2 pt-4">
          <AddToCartButton product={product} className="w-full" />
          <Button asChild className="w-full" variant="secondary">
            <Link href={`/shop/${product.slug}`}>
              View details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </motion.article>
  );
}
