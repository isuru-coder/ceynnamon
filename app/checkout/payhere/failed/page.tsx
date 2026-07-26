import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "PayHere Payment Failed",
  description:
    "Your Ceynnamon PayHere payment was not completed. Your cart is still saved in this browser."
};

type PayHereFailedPageProps = {
  searchParams: Promise<{ order?: string }>;
};

export default async function PayHereFailedPage({ searchParams }: PayHereFailedPageProps) {
  const { order } = await searchParams;

  return (
    <section className="container flex min-h-[calc(100vh-260px)] items-center py-16">
      <Card className="mx-auto max-w-2xl bg-white">
        <CardContent className="p-8 text-center">
          <h1 className="font-display text-5xl text-cinnamon-900">
            PayHere payment was not completed.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            No retail payment has been confirmed. Your cart remains saved in
            this browser, and bulk inquiries stay separate from online payment.
          </p>
          {order ? (
            <p className="mt-5 rounded-md bg-gold-100 px-4 py-3 text-sm font-semibold text-cinnamon-900">
              Pending order: {order}
            </p>
          ) : null}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/checkout">Try again</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/cart">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to cart
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
