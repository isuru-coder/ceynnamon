"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/commerce/cart-provider";
import { Button } from "@/components/ui/button";

export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <Button className="relative" size="icon" aria-label="Open cart" onClick={openCart}>
      <ShoppingBag className="h-5 w-5" />
      {itemCount > 0 ? (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-300 px-1 text-[11px] font-bold text-cinnamon-900">
          {itemCount}
        </span>
      ) : null}
    </Button>
  );
}
