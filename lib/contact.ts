export const contactEmail = "info@ceynavera.com";
export const contactWhatsAppNumber = "94765477557";

export const whatsappMessages = {
  retail: "Hello Ceynavera, I would like to ask about your retail cinnamon products and availability.",
  business: "Hello Ceynavera, I have a business inquiry about Ceylon cinnamon supply.",
  bulk: "Hello Ceynavera, I would like a bulk or wholesale cinnamon quote. Please share the next steps."
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${contactWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export function contactDraftUrl(fields: FormData) {
  const subject = `Ceynavera enquiry · ${fields.get("orderType") || "General"}`;
  const signature = ["name", "company", "email"].map(key => fields.get(key)).filter(Boolean);
  const body = [fields.get("message"), "", ...signature].join("\r\n");

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
