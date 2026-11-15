import "server-only";

const PAYPAL_SUPPORTED_CURRENCIES = new Set([
  "AUD",
  "BRL",
  "CAD",
  "CNY",
  "CZK",
  "DKK",
  "EUR",
  "HKD",
  "HUF",
  "ILS",
  "JPY",
  "MYR",
  "MXN",
  "TWD",
  "NZD",
  "NOK",
  "PHP",
  "PLN",
  "GBP",
  "SGD",
  "SEK",
  "CHF",
  "THB",
  "USD"
]);

type PayPalLink = {
  href: string;
  rel: string;
  method: string;
};

type PayPalOrderResponse = {
  id: string;
  status: string;
  links?: PayPalLink[];
};

type PayPalCaptureResponse = {
  id: string;
  status: string;
  payer?: {
    email_address?: string;
  };
  purchase_units?: Array<{
    payments?: {
      captures?: Array<{
        id: string;
        status: string;
        amount?: {
          currency_code: string;
          value: string;
        };
      }>;
    };
  }>;
};

type PayPalWebhookVerificationResponse = {
  verification_status: "SUCCESS" | "FAILURE";
};

export type PayPalOrderItem = {
  name: string;
  slug: string;
  quantity: number;
  unitAmount: number;
};

export function hasPayPalEnv() {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

export function hasPayPalWebhookEnv() {
  return Boolean(hasPayPalEnv() && process.env.PAYPAL_WEBHOOK_ID);
}

export function isPayPalSupportedCurrency(currency: string) {
  return PAYPAL_SUPPORTED_CURRENCIES.has(currency.toUpperCase());
}

export function formatPayPalAmount(amount: number, currency: string) {
  return ["HUF", "JPY", "TWD"].includes(currency.toUpperCase())
    ? Math.round(amount).toString()
    : amount.toFixed(2);
}

function getPayPalConfig() {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  const sandbox = process.env.PAYPAL_SANDBOX !== "false";

  if (!clientId || !clientSecret) {
    throw new Error("Missing PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET");
  }

  return {
    clientId,
    clientSecret,
    baseUrl: sandbox ? "https://api-m.sandbox.paypal.com" : "https://api-m.paypal.com"
  };
}

async function getPayPalAccessToken() {
  const { clientId, clientSecret, baseUrl } = getPayPalConfig();
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials",
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Could not authenticate with PayPal.");
  }

  const data = (await response.json()) as { access_token?: string };

  if (!data.access_token) {
    throw new Error("PayPal did not return an access token.");
  }

  return data.access_token;
}

async function paypalRequest<T>(path: string, options: RequestInit = {}) {
  const { baseUrl } = getPayPalConfig();
  const accessToken = await getPayPalAccessToken();
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    let message = "PayPal request failed.";

    try {
      const errorBody = (await response.json()) as { message?: string; details?: Array<{ description?: string }> };
      message = errorBody.details?.[0]?.description ?? errorBody.message ?? message;
    } catch {
      // Keep the generic message when PayPal returns a non-JSON error body.
    }

    throw new Error(message);
  }

  return (await response.json()) as T;
}

export async function createPayPalOrder(input: {
  orderId: string;
  orderNumber: string;
  currency: string;
  total: number;
  items: PayPalOrderItem[];
  returnUrl: string;
  cancelUrl: string;
}) {
  const currency = input.currency.toUpperCase();
  const itemTotal = input.items.reduce(
    (total, item) => total + item.unitAmount * item.quantity,
    0
  );

  const order = await paypalRequest<PayPalOrderResponse>("/v2/checkout/orders", {
    method: "POST",
    headers: {
      "PayPal-Request-Id": input.orderId
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: input.orderId,
          invoice_id: input.orderNumber,
          custom_id: input.orderNumber,
          description: `Ceynavera retail order ${input.orderNumber}`,
          amount: {
            currency_code: currency,
            value: formatPayPalAmount(input.total, currency),
            breakdown: {
              item_total: {
                currency_code: currency,
                value: formatPayPalAmount(itemTotal, currency)
              }
            }
          },
          items: input.items.map((item) => ({
            name: item.name.slice(0, 127),
            quantity: String(item.quantity),
            sku: item.slug,
            category: "PHYSICAL_GOODS",
            unit_amount: {
              currency_code: currency,
              value: formatPayPalAmount(item.unitAmount, currency)
            }
          }))
        }
      ],
      payment_source: {
        paypal: {
          experience_context: {
            brand_name: "Ceynavera",
            landing_page: "LOGIN",
            shipping_preference: "NO_SHIPPING",
            user_action: "PAY_NOW",
            return_url: input.returnUrl,
            cancel_url: input.cancelUrl
          }
        }
      }
    })
  });
  const approvalUrl = order.links?.find((link) => link.rel === "payer-action")?.href ??
    order.links?.find((link) => link.rel === "approve")?.href;

  if (!approvalUrl) {
    throw new Error("PayPal did not return an approval URL.");
  }

  return {
    id: order.id,
    status: order.status,
    approvalUrl
  };
}

export async function capturePayPalOrder(paypalOrderId: string) {
  const capture = await paypalRequest<PayPalCaptureResponse>(
    `/v2/checkout/orders/${paypalOrderId}/capture`,
    {
      method: "POST",
      headers: {
        "PayPal-Request-Id": `${paypalOrderId}-capture`
      },
      body: "{}"
    }
  );
  const firstCapture = capture.purchase_units?.[0]?.payments?.captures?.[0];

  return {
    paypalOrderId: capture.id,
    status: capture.status,
    captureId: firstCapture?.id ?? null,
    captureStatus: firstCapture?.status ?? null,
    payerEmail: capture.payer?.email_address ?? null
  };
}

export async function verifyPayPalWebhookSignature(
  headers: Headers,
  webhookEvent: unknown
) {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  const authAlgo = headers.get("paypal-auth-algo");
  const certUrl = headers.get("paypal-cert-url");
  const transmissionId = headers.get("paypal-transmission-id");
  const transmissionSig = headers.get("paypal-transmission-sig");
  const transmissionTime = headers.get("paypal-transmission-time");

  if (!webhookId) {
    throw new Error("Missing PAYPAL_WEBHOOK_ID");
  }

  if (!authAlgo || !certUrl || !transmissionId || !transmissionSig || !transmissionTime) {
    return false;
  }

  const verification = await paypalRequest<PayPalWebhookVerificationResponse>(
    "/v1/notifications/verify-webhook-signature",
    {
      method: "POST",
      body: JSON.stringify({
        auth_algo: authAlgo,
        cert_url: certUrl,
        transmission_id: transmissionId,
        transmission_sig: transmissionSig,
        transmission_time: transmissionTime,
        webhook_id: webhookId,
        webhook_event: webhookEvent
      })
    }
  );

  return verification.verification_status === "SUCCESS";
}
