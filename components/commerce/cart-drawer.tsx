"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { CartLineItem } from "@/components/commerce/cart-line-item";
import { formatCartMoney, useCart } from "@/components/commerce/cart-provider";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { isOpen, closeCart, items, itemCount, subtotal, currency } = useCart();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-cinnamon-900/30 backdrop-blur-sm"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col border-l bg-white shadow-premium"
            aria-label="Shopping cart"
            initial={{ x: prefersReducedMotion ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: prefersReducedMotion ? 0 : "100%" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <p className="font-display text-3xl text-cinnamon-900">Cart</p>
                <p className="text-sm text-muted-foreground">{itemCount} items</p>
              </div>
              <Button type="button" variant="ghost" size="icon" aria-label="Close cart" onClick={closeCart}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-5">
              {items.length > 0 ? (
                items.map((item) => <CartLineItem key={item.product.slug} item={item} />)
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-3xl text-cinnamon-900">Your cart is empty.</p>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                    Add Ceylon cinnamon sticks, powder, or leaf oil and your cart will stay saved for checkout.
                  </p>
                  <Button asChild className="mt-6" onClick={closeCart}>
                    <Link href="/shop">Shop products</Link>
                  </Button>
                </div>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-muted-foreground">Subtotal</p>
                  <p className="font-display text-3xl text-cinnamon-900">
                    {formatCartMoney(subtotal, currency)}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Shipping is calculated after we confirm destination and packing details.
                </p>
                <div className="mt-5 grid gap-2">
                  <Button asChild onClick={closeCart}>
                    <Link href="/checkout">Checkout</Link>
                  </Button>
                  <Button asChild variant="outline" onClick={closeCart}>
                    <Link href="/cart">View cart</Link>
                  </Button>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
