"use server";

import { hasSupabaseAdminEnv, hasSupabaseEnv } from "@/lib/env";
import { contactEmail } from "@/lib/contact";
import { hasEmailEnv, sendEmail } from "@/lib/email";
import { createAdminClient } from "@/lib/supabase/admin";
import { submitBulkInquiry } from "@/lib/supabase/queries";

export type BulkInquiryPayload = {
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  productInterest: string;
  quantity: string;
  packagingRequirement: string;
  deliveryRequirement: string;
  message: string;
};

export type BulkInquiryResult = {
  ok: boolean;
  message: string;
  inquiryId?: string;
  emailDraftUrl?: string;
};

function clean(value: string) {
  return value.trim();
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function errorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;

    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return "Could not save the inquiry. Please try again.";
}
function validate(payload: BulkInquiryPayload) {
  if (!clean(payload.buyerName)) return "Buyer name is required.";
  if (!clean(payload.email)) return "Email is required.";
  if (!clean(payload.country)) return "Country is required.";
  if (!clean(payload.productInterest)) return "Product interest is required.";
  if (!clean(payload.quantity)) return "Expected quantity is required.";
  return null;
}

function inquiryRows(payload: BulkInquiryPayload) {
  return [
    ["Buyer", payload.buyerName],
    ["Company", payload.companyName || "Not provided"],
    ["Email", payload.email],
    ["Phone / WhatsApp", payload.phone || "Not provided"],
    ["Country", payload.country],
    ["Product", payload.productInterest],
    ["Expected quantity", payload.quantity],
    ["Packaging", payload.packagingRequirement || "To discuss"],
    ["Delivery / export", payload.deliveryRequirement || "To discuss"],
    ["Message", payload.message || "No additional message"]
  ];
}

function inquiryDraftUrl(payload: BulkInquiryPayload, inquiryId?: string) {
  const subject = `Ceynavera bulk inquiry · ${clean(payload.productInterest)}`;
  const lines = inquiryRows(payload).map(([label, value]) => `${label}: ${value}`);
  if (inquiryId) lines.push(`Inquiry reference: ${inquiryId}`);

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

function tableHtml(payload: BulkInquiryPayload) {
  return `<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;font-size:14px">${inquiryRows(payload)
    .map(
      ([label, value]) =>
        `<tr><td style="border:1px solid #eadfd5;font-weight:bold;color:#5b2f21;width:170px">${escapeHtml(label)}</td><td style="border:1px solid #eadfd5;color:#2c1812">${escapeHtml(value)}</td></tr>`
    )
    .join("")}</table>`;
}

async function sendInquiryEmails(payload: BulkInquiryPayload, inquiryId: string) {
  if (!hasEmailEnv()) {
    return false;
  }

  const customerHtml = `
    <div style="font-family:Arial,sans-serif;color:#2c1812">
      <h1 style="font-family:Georgia,serif;color:#5b2f21">We received your Ceynavera bulk inquiry</h1>
      <p>Thank you for contacting Ceynavera. Our team will review your product, quantity, packaging, and export requirements before replying with the next step.</p>
      ${tableHtml(payload)}
      <p style="margin-top:20px;color:#6d5b52">Inquiry reference: ${escapeHtml(inquiryId)}</p>
    </div>`;
  const adminHtml = `
    <div style="font-family:Arial,sans-serif;color:#2c1812">
      <h1 style="font-family:Georgia,serif;color:#5b2f21">New Ceynavera bulk inquiry</h1>
      ${tableHtml(payload)}
      <p style="margin-top:20px;color:#6d5b52">Inquiry ID: ${escapeHtml(inquiryId)}</p>
    </div>`;

  await Promise.all([
    sendEmail({
      to: clean(payload.email),
      subject: "Ceynavera received your bulk inquiry",
      html: customerHtml,
      replyTo: contactEmail
    }),
    sendEmail({
      to: contactEmail,
      subject: `New bulk inquiry: ${clean(payload.productInterest)}`,
      html: adminHtml,
      replyTo: clean(payload.email)
    })
  ]);

  return true;
}

export async function submitBulkInquiryAction(
  payload: BulkInquiryPayload
): Promise<BulkInquiryResult> {
  const validationError = validate(payload);

  if (validationError) {
    return {
      ok: false,
      message: validationError
    };
  }

  if (!hasSupabaseEnv()) {
    return {
      ok: false,
      message: "Please send your inquiry from your email app.",
      emailDraftUrl: inquiryDraftUrl(payload)
    };
  }

  try {
    const inquiryInput = {
      buyer_name: clean(payload.buyerName),
      company_name: clean(payload.companyName) || null,
      email: clean(payload.email),
      phone: clean(payload.phone) || null,
      country: clean(payload.country),
      product_interest: clean(payload.productInterest),
      quantity: clean(payload.quantity),
      packaging_requirement: clean(payload.packagingRequirement) || null,
      delivery_requirement: clean(payload.deliveryRequirement) || null,
      message: clean(payload.message) || null
    };

    const inquiry = hasSupabaseAdminEnv()
      ? await createAdminClient()
          .from("bulk_inquiries")
          .insert(inquiryInput as never)
          .select("*")
          .single()
          .then(({ data, error }) => {
            if (error) throw error;
            return data;
          })
      : await submitBulkInquiry(inquiryInput);

    let emailSent = false;

    try {
      emailSent = await sendInquiryEmails(payload, inquiry.id);
    } catch {
      emailSent = false;
    }

    return {
      ok: true,
      inquiryId: inquiry.id,
      message: emailSent
        ? "Inquiry saved. Confirmation and admin notification emails were sent."
        : "Your inquiry is saved. You can also email a copy directly to our team.",
      emailDraftUrl: emailSent ? undefined : inquiryDraftUrl(payload, inquiry.id)
    };
  } catch (error) {
    console.error("Bulk inquiry save failed", error);

    return {
      ok: false,
      message: errorMessage(error),
      emailDraftUrl: inquiryDraftUrl(payload)
    };
  }
}







