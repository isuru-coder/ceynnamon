import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ClearCartOnSuccess } from "@/components/checkout/clear-cart-on-success";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Payment Successful",
  description:
    "Your Ceynnamon payment was successful. We will confirm packing and shipping details shortly."
};

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id: sessionId } = await searchParams;

  return (
    <section className="container flex min-h-[calc(100vh-260px)] items-center py-16">
      <ClearCartOnSuccess />
      <Card className="mx-auto max-w-2xl border-leaf-100 bg-white">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-leaf-500" />
          <h1 className="mt-6 font-display text-5xl text-cinnamon-900">
            Payment received.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Thank you for ordering from Ceynnamon. Stripe has confirmed the
            checkout session, and our team will prepare your Ceylon cinnamon
            order for packing and shipping review.
          </p>
          {sessionId ? (
            <p className="mt-5 rounded-md bg-gold-100 px-4 py-3 text-xs font-semibold text-cinnamon-900">
              Stripe session: {sessionId}
            </p>
          ) : null}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/shop">Continue shopping</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Ceynnamon</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
