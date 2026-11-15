import { NextResponse } from "next/server";
import {
  hasPayPalWebhookEnv,
  verifyPayPalWebhookSignature
} from "@/lib/paypal";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type PayPalWebhookEvent = {
  event_type?: string;
  resource?: {
    id?: string;
    status?: string;
    invoice_id?: string;
    custom_id?: string;
    supplementary_data?: {
      related_ids?: {
        order_id?: string;
      };
    };
  };
};

function getOrderLookup(event: PayPalWebhookEvent) {
  return {
    paypalOrderId: event.resource?.supplementary_data?.related_ids?.order_id ?? null,
    orderNumber: event.resource?.custom_id ?? event.resource?.invoice_id ?? null,
    captureId: event.resource?.id ?? null,
    paypalStatus: event.resource?.status ?? event.event_type ?? null
  };
}

async function updateOrderFromWebhook(event: PayPalWebhookEvent) {
  const { paypalOrderId, orderNumber, captureId, paypalStatus } = getOrderLookup(event);

  if (!paypalOrderId && !orderNumber) {
    return;
  }

  const supabase = createAdminClient();
  const status =
    event.event_type === "PAYMENT.CAPTURE.COMPLETED"
      ? "paid"
      : event.event_type === "PAYMENT.CAPTURE.REFUNDED"
        ? "refunded"
        : event.event_type === "PAYMENT.CAPTURE.DENIED"
          ? "cancelled"
          : null;

  if (!status) {
    return;
  }

  let query = supabase
    .from("orders")
    .update({
      status,
      paypal_capture_id: captureId,
      paypal_status: paypalStatus,
      payment_provider: "paypal",
      paid_at: status === "paid" ? new Date().toISOString() : null
    } as never);

  query = paypalOrderId
    ? query.eq("paypal_order_id", paypalOrderId)
    : query.eq("order_number", orderNumber ?? "");

  const { error } = await query;

  if (error) {
    throw error;
  }
}

export async function POST(request: Request) {
  if (!hasPayPalWebhookEnv()) {
    return NextResponse.json(
      { error: "PayPal webhook is not configured" },
      { status: 500 }
    );
  }

  const event = (await request.json()) as PayPalWebhookEvent;
  const isVerified = await verifyPayPalWebhookSignature(request.headers, event);

  if (!isVerified) {
    return NextResponse.json({ error: "Invalid PayPal signature" }, { status: 400 });
  }

  await updateOrderFromWebhook(event);

  return NextResponse.json({ received: true });
}
