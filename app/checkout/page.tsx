import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Enter customer details, shipping address, and review your Ceynnamon order before submission."
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
