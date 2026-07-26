"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { formatCartMoney, useCart } from "@/components/commerce/cart-provider";
import { QuantityControl } from "@/components/commerce/quantity-control";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/lib/commerce/types";

export function CartLineItem({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();
  const lineTotal = (item.product.price ?? 0) * item.quantity;

  return (
    <div className="grid grid-cols-[88px_1fr] gap-4 border-b py-5 last:border-b-0">
      <Link
        href={`/shop/${item.product.slug}`}
        className="relative aspect-square overflow-hidden rounded-md bg-cinnamon-50"
      >
        <Image
          src={item.product.image}
          alt={item.product.imageAlt}
          fill
          className="object-cover"
          sizes="88px"
        />
      </Link>
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link
              href={`/shop/${item.product.slug}`}
              className="font-display text-xl text-cinnamon-900 hover:text-cinnamon-700"
            >
              {item.product.name}
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.product.weight ?? "Ceylon cinnamon"}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Remove ${item.product.name}`}
            onClick={() => removeItem(item.product.slug)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <QuantityControl
            quantity={item.quantity}
            onChange={(quantity) => updateQuantity(item.product.slug, quantity)}
          />
          <p className="font-semibold text-cinnamon-800">
            {formatCartMoney(lineTotal, item.product.currency)}
          </p>
        </div>
      </div>
    </div>
  );
}
