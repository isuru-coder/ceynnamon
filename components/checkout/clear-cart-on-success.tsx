"use client";

import { useEffect } from "react";
import { useCart } from "@/components/commerce/cart-provider";

export function ClearCartOnSuccess() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
