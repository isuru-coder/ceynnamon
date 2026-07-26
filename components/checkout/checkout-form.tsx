"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { CheckCircle2 } from "lucide-react";
import { createCheckoutOrder, type CheckoutResult } from "@/app/checkout/actions";
import { formatCartMoney, useCart } from "@/components/commerce/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { CheckoutCustomer, ShippingAddress } from "@/lib/commerce/types";

const emptyCustomer: CheckoutCustomer = {
  name: "",
  email: "",
  phone: ""
};

const emptyShippingAddress: ShippingAddress = {
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "Sri Lanka"
};

export function CheckoutForm() {
  const { items, subtotal, currency, isSyncing } = useCart();
  const payHereFormRef = useRef<HTMLFormElement>(null);
  const [customer, setCustomer] = useState(emptyCustomer);
  const [shippingAddress, setShippingAddress] = useState(emptyShippingAddress);
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const canCheckout =
    items.length > 0 &&
    !isSyncing &&
    !items.some((item) => item.product.price === null || item.product.productType === "bulk");
  const shippingLabel = "Confirmed after review";
  const total = subtotal;

  const orderItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        lineTotal: (item.product.price ?? 0) * item.quantity
      })),
    [items]
  );

  function submitCheckout() {
    setResult(null);

    startTransition(async () => {
      const checkoutResult = await createCheckoutOrder({
        customer,
        shippingAddress,
        notes
      });

      setResult(checkoutResult);

      if (checkoutResult.ok && checkoutResult.payHere) {
        window.setTimeout(() => {
          payHereFormRef.current?.submit();
        }, 0);
      }
    });
  }

  return (
    <section className="container py-14 md:py-20">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
          Checkout
        </p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900 md:text-6xl">
          Confirm your Ceynnamon order.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Checkout is protected by Supabase Auth. Your cart is saved to your
          customer account before payment, then Ceynnamon prepares the order and
          confirms shipping.
        </p>
      </div>

      {result?.ok ? (
        <Card className="mt-10 max-w-2xl border-leaf-100 bg-white">
          <CardContent className="p-7">
            <CheckCircle2 className="h-9 w-9 text-leaf-500" />
            <h2 className="mt-5 font-display text-3xl text-cinnamon-900">
              PayHere checkout prepared.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {result.message}
            </p>
            <p className="mt-4 rounded-md bg-gold-100 px-4 py-3 text-sm font-semibold text-cinnamon-900">
              Order number: {result.orderNumber}
            </p>
            {result.payHere ? (
              <form ref={payHereFormRef} method="post" action={result.payHere.actionUrl}>
                {Object.entries(result.payHere.fields).map(([name, value]) => (
                  <input key={name} type="hidden" name={name} value={value} />
                ))}
                <Button className="mt-6" type="submit">
                  Continue to PayHere
                </Button>
              </form>
            ) : (
              <Button asChild className="mt-6">
                <Link href="/shop">Continue shopping</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-3xl text-cinnamon-900">Customer details</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Input
                    placeholder="Full name"
                    aria-label="Full name"
                    value={customer.name}
                    onChange={(event) =>
                      setCustomer((current) => ({ ...current, name: event.target.value }))
                    }
                  />
                  <Input
                    type="email"
                    placeholder="Email address"
                    aria-label="Email address"
                    value={customer.email}
                    onChange={(event) =>
                      setCustomer((current) => ({ ...current, email: event.target.value }))
                    }
                  />
                  <Input
                    placeholder="Phone"
                    aria-label="Phone"
                    value={customer.phone}
                    onChange={(event) =>
                      setCustomer((current) => ({ ...current, phone: event.target.value }))
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="font-display text-3xl text-cinnamon-900">Shipping address</h2>
                <div className="mt-5 grid gap-4">
                  <Input
                    placeholder="Address line 1"
                    aria-label="Address line 1"
                    value={shippingAddress.line1}
                    onChange={(event) =>
                      setShippingAddress((current) => ({ ...current, line1: event.target.value }))
                    }
                  />
                  <Input
                    placeholder="Address line 2"
                    aria-label="Address line 2"
                    value={shippingAddress.line2}
                    onChange={(event) =>
                      setShippingAddress((current) => ({ ...current, line2: event.target.value }))
                    }
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      placeholder="City"
                      aria-label="City"
                      value={shippingAddress.city}
                      onChange={(event) =>
                        setShippingAddress((current) => ({ ...current, city: event.target.value }))
                      }
                    />
                    <Input
                      placeholder="Province / state"
                      aria-label="Province or state"
                      value={shippingAddress.region}
                      onChange={(event) =>
                        setShippingAddress((current) => ({ ...current, region: event.target.value }))
                      }
                    />
                    <Input
                      placeholder="Postal code"
                      aria-label="Postal code"
                      value={shippingAddress.postalCode}
                      onChange={(event) =>
                        setShippingAddress((current) => ({
                          ...current,
                          postalCode: event.target.value
                        }))
                      }
                    />
                    <Input
                      placeholder="Country"
                      aria-label="Country"
                      value={shippingAddress.country}
                      onChange={(event) =>
                        setShippingAddress((current) => ({
                          ...current,
                          country: event.target.value
                        }))
                      }
                    />
                  </div>
                  <textarea
                    className="min-h-28 w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Delivery notes, preferred packing, or gift message"
                    aria-label="Order notes"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="h-fit">
            <CardContent className="p-6">
              <h2 className="font-display text-3xl text-cinnamon-900">Order summary</h2>
              {orderItems.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {orderItems.map((item) => (
                    <div key={item.product.slug} className="flex justify-between gap-4 text-sm">
                      <div>
                        <p className="font-semibold text-cinnamon-900">{item.product.name}</p>
                        <p className="text-muted-foreground">
                          {item.quantity} x {item.product.displayPrice}
                        </p>
                      </div>
                      <p className="font-semibold text-cinnamon-800">
                        {formatCartMoney(item.lineTotal, item.product.currency)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  Your cart is empty. Add retail products before checkout.
                </p>
              )}

              <div className="mt-6 space-y-3 border-t pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{formatCartMoney(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">{shippingLabel}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="font-semibold text-cinnamon-900">Total</span>
                  <span className="font-display text-2xl text-cinnamon-900">
                    {formatCartMoney(total, currency)}
                  </span>
                </div>
              </div>

              {result && !result.ok ? (
                <p className="mt-4 rounded-md border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                  {result.message}
                </p>
              ) : null}

              {isSyncing ? (
                <p className="mt-4 rounded-md bg-gold-100 px-4 py-3 text-sm text-cinnamon-900">
                  Saving your cart to your Ceynnamon account...
                </p>
              ) : null}

              <Button
                className="mt-6 w-full"
                disabled={!canCheckout || isPending}
                onClick={submitCheckout}
              >
                {isPending ? "Preparing PayHere..." : "Pay with PayHere"}
              </Button>
              <Button asChild className="mt-2 w-full" variant="outline">
                <Link href="/cart">Back to cart</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
