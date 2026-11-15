import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { ClearCartOnSuccess } from "@/components/checkout/clear-cart-on-success";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { capturePayPalOrder } from "@/lib/paypal";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: "Payment Successful",
  description:
    "Your Ceynavera PayPal payment was successful. We will confirm packing and shipping details shortly."
};

type SuccessPageProps = {
  searchParams: Promise<{ order?: string; token?: string }>;
};

async function confirmPayPalPayment(orderNumber?: string, token?: string) {
  if (!orderNumber) {
    return {
      ok: false,
      title: "Order reference missing.",
      message:
        "PayPal returned to Ceynavera without an order reference. Please contact us if PayPal shows a completed payment.",
      reference: null
    };
  }

  const supabase = createAdminClient();
  const { data: order, error } = await supabase
    .from("orders")
    .select("id, order_number, status, paypal_order_id")
    .eq("order_number", orderNumber)
    .maybeSingle();

  if (error || !order) {
    return {
      ok: false,
      title: "Order not found.",
      message:
        "We could not find this pending order. Please contact Ceynavera before trying another payment.",
      reference: orderNumber
    };
  }

  if (order.status === "paid") {
    return {
      ok: true,
      title: "Payment already received.",
      message:
        "Thank you for ordering from Ceynavera. Your PayPal payment was already confirmed, and our team will prepare your Ceylon cinnamon order.",
      reference: order.order_number
    };
  }

  if (!token || token !== order.paypal_order_id) {
    return {
      ok: false,
      title: "PayPal confirmation missing.",
      message:
        "PayPal did not return a matching payment token for this order. Your cart is still saved, and no payment has been marked as received.",
      reference: order.order_number
    };
  }

  let capture;

  try {
    capture = await capturePayPalOrder(token);
  } catch (error) {
    return {
      ok: false,
      title: "PayPal payment not confirmed.",
      message:
        error instanceof Error
          ? error.message
          : "PayPal could not confirm this payment. Please contact Ceynavera if PayPal shows a charge.",
      reference: order.order_number
    };
  }

  const isCompleted = capture.status === "COMPLETED" || capture.captureStatus === "COMPLETED";

  try {
    const { error: updateError } = await supabase
      .from("orders")
      .update({
        status: isCompleted ? "paid" : "pending",
        paypal_capture_id: capture.captureId,
        paypal_status: capture.captureStatus ?? capture.status,
        paid_at: isCompleted ? new Date().toISOString() : null,
        payment_provider: "paypal"
      } as never)
      .eq("id", order.id);

    if (updateError) {
      throw updateError;
    }
  } catch {
    return {
      ok: false,
      title: "Payment captured, order update pending.",
      message:
        "PayPal confirmed the payment, but Ceynavera could not update the order record automatically. Please contact us with this order number.",
      reference: order.order_number
    };
  }

  return {
    ok: isCompleted,
    title: isCompleted ? "Payment received." : "Payment is still pending.",
    message: isCompleted
      ? "Thank you for ordering from Ceynavera. PayPal has confirmed the payment, and our team will prepare your Ceylon cinnamon order."
      : "PayPal returned the order, but the capture is not completed yet. We will review the pending order before packing.",
    reference: order.order_number
  };
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { order, token } = await searchParams;
  const result = await confirmPayPalPayment(order, token);

  return (
    <section className="container flex min-h-[calc(100vh-260px)] items-center py-16">
      {result.ok ? <ClearCartOnSuccess /> : null}
      <Card className="mx-auto max-w-2xl border-leaf-100 bg-white">
        <CardContent className="p-8 text-center">
          {result.ok ? (
            <CheckCircle2 className="mx-auto h-12 w-12 text-leaf-500" />
          ) : (
            <CircleAlert className="mx-auto h-12 w-12 text-gold-500" />
          )}
          <h1 className="mt-6 font-display text-5xl text-cinnamon-900">
            {result.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {result.message}
          </p>
          {result.reference ? (
            <p className="mt-5 rounded-md bg-gold-100 px-4 py-3 text-xs font-semibold text-cinnamon-900">
              Order: {result.reference}
            </p>
          ) : null}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/shop">Continue shopping</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Ceynavera</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
