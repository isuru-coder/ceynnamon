import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  createPayHereNotificationHash,
  getPayHereConfig,
  verifyPayHereMd5Sig
} from "@/lib/payhere";

export const runtime = "nodejs";

function getValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function mapPayHereStatus(statusCode: string) {
  if (statusCode === "2") {
    return "paid";
  }

  if (statusCode === "0") {
    return "pending";
  }

  return "cancelled";
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const payHere = getPayHereConfig();
  const merchantId = getValue(formData, "merchant_id");
  const orderId = getValue(formData, "order_id");
  const paymentId = getValue(formData, "payment_id");
  const amount = getValue(formData, "payhere_amount");
  const currency = getValue(formData, "payhere_currency");
  const statusCode = getValue(formData, "status_code");
  const statusMessage = getValue(formData, "status_message");
  const method = getValue(formData, "method");
  const receivedSignature = getValue(formData, "md5sig").toUpperCase();

  if (merchantId !== payHere.merchantId) {
    return NextResponse.json({ error: "Invalid merchant id" }, { status: 400 });
  }

  const expectedSignature = createPayHereNotificationHash({
    merchantId,
    orderId,
    amount,
    currency,
    statusCode,
    merchantSecret: payHere.merchantSecret
  });

  if (!verifyPayHereMd5Sig(expectedSignature, receivedSignature)) {
    return NextResponse.json({ error: "Invalid PayHere signature" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("id, total, currency")
    .eq("order_number", orderId)
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const orderAmount = Number(order.total).toFixed(2);

  if (order.currency !== currency || orderAmount !== Number(amount).toFixed(2)) {
    return NextResponse.json({ error: "Payment amount mismatch" }, { status: 400 });
  }

  const nextStatus = mapPayHereStatus(statusCode);
  const { error: updateError } = await supabase
    .from("orders")
    .update({
      status: nextStatus,
      payment_provider: "payhere",
      paid_at: nextStatus === "paid" ? new Date().toISOString() : null,
      payhere_payment_id: paymentId || null,
      payhere_status_code: statusCode || null,
      payhere_status_message: statusMessage || null,
      payhere_method: method || null
    } as never)
    .eq("id", order.id);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
