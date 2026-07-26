"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CartLineItem } from "@/components/commerce/cart-line-item";
import { formatCartMoney, useCart } from "@/components/commerce/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function CartPageClient() {
  const { items, itemCount, subtotal, currency, clearCart, isAuthenticated, isSyncing } = useCart();

  return (
    <section className="container py-14 md:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
          Shopping cart
        </p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900 md:text-6xl">
          Review your cinnamon order.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {isAuthenticated
            ? "Your cart is saved to your Ceynnamon account. Adjust quantities before checkout."
            : "Your cart is saved in this browser while you shop. You will sign in or create an account before checkout."}
        </p>
      </div>

      {items.length > 0 ? (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <Card>
            <CardContent className="px-5 py-0">
              {items.map((item) => (
                <CartLineItem key={item.product.slug} item={item} />
              ))}
            </CardContent>
          </Card>
          <Card className="h-fit">
            <CardContent className="p-6">
              <h2 className="font-display text-3xl text-cinnamon-900">Order summary</h2>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items</span>
                  <span className="font-medium">{itemCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{formatCartMoney(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">Calculated after details</span>
                </div>
              </div>
              {isSyncing ? (
                <p className="mt-5 rounded-md bg-gold-100 px-4 py-3 text-sm text-cinnamon-900">
                  Saving cart to your account...
                </p>
              ) : null}
              <Button asChild className="mt-6 w-full">
                <Link href="/checkout">
                  Continue to checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button className="mt-2 w-full" variant="outline" onClick={clearCart}>
                Clear cart
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="mt-10 max-w-xl">
          <CardContent className="p-8">
            <h2 className="font-display text-3xl text-cinnamon-900">Your cart is empty.</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Add retail Ceylon cinnamon products to begin an order.
            </p>
            <Button asChild className="mt-6">
              <Link href="/shop">Shop products</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
