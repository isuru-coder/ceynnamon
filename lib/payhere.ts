import "server-only";
import { createHash, timingSafeEqual } from "crypto";

export type PayHereFormFields = Record<string, string>;

export function hasPayHereEnv() {
  return Boolean(process.env.PAYHERE_MERCHANT_ID && process.env.PAYHERE_MERCHANT_SECRET);
}

export function getPayHereConfig() {
  const merchantId = process.env.PAYHERE_MERCHANT_ID;
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
  const sandbox = process.env.PAYHERE_SANDBOX !== "false";
  const currency = process.env.PAYHERE_CURRENCY ?? "LKR";

  if (!merchantId || !merchantSecret) {
    throw new Error("Missing PAYHERE_MERCHANT_ID or PAYHERE_MERCHANT_SECRET");
  }

  return {
    merchantId,
    merchantSecret,
    currency,
    actionUrl: sandbox
      ? "https://sandbox.payhere.lk/pay/checkout"
      : "https://www.payhere.lk/pay/checkout"
  };
}

function md5(value: string) {
  return createHash("md5").update(value, "utf8").digest("hex").toUpperCase();
}

export function formatPayHereAmount(amount: number) {
  return amount.toFixed(2);
}

export function createPayHereCheckoutHash(input: {
  merchantId: string;
  orderId: string;
  amount: string;
  currency: string;
  merchantSecret: string;
}) {
  const hashedSecret = md5(input.merchantSecret);

  return md5(
    `${input.merchantId}${input.orderId}${input.amount}${input.currency}${hashedSecret}`
  );
}

export function createPayHereNotificationHash(input: {
  merchantId: string;
  orderId: string;
  amount: string;
  currency: string;
  statusCode: string;
  merchantSecret: string;
}) {
  const hashedSecret = md5(input.merchantSecret);

  return md5(
    `${input.merchantId}${input.orderId}${input.amount}${input.currency}${input.statusCode}${hashedSecret}`
  );
}

export function verifyPayHereMd5Sig(expected: string, received: string) {
  const expectedBuffer = Buffer.from(expected, "utf8");
  const receivedBuffer = Buffer.from(received, "utf8");

  return (
    expectedBuffer.length === receivedBuffer.length &&
    timingSafeEqual(expectedBuffer, receivedBuffer)
  );
}
