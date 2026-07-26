"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/commerce/cart-provider";
import type { CartProduct, StorefrontProduct } from "@/lib/commerce/types";

function toCartProduct(product: StorefrontProduct): CartProduct {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    displayPrice: product.displayPrice,
    price: product.price,
    currency: product.currency,
    weight: product.weight,
    image: product.image,
    imageAlt: product.imageAlt,
    stockQuantity: product.stockQuantity,
    productType: product.productType
  };
}

type AddToCartButtonProps = {
  product: StorefrontProduct;
  quantity?: number;
  className?: string;
  size?: "default" | "sm" | "lg";
};

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  size = "default"
}: AddToCartButtonProps) {
  const { addItem } = useCart();

  if (product.price === null || product.productType === "bulk") {
    return (
      <Button asChild className={className} size={size} variant="outline">
        <Link href="/bulk-supply">Request quote</Link>
      </Button>
    );
  }

  return (
    <Button
      className={className}
      size={size}
      onClick={() => addItem(toCartProduct(product), quantity)}
    >
      <ShoppingBag className="mr-2 h-4 w-4" />
      Add to cart
    </Button>
  );
}
