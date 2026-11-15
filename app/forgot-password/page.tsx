import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/customer-auth-form";

export const metadata: Metadata = {
  title: "Forgot Password",
  description:
    "Request a secure Supabase password reset email for your Ceynavera customer account."
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
