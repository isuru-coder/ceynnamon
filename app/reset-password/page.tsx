import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ResetPasswordForm } from "@/components/auth/customer-auth-form";
import { hasSupabaseEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Reset Password",
  description:
    "Create a new password for your Ceynnamon customer account after Supabase password recovery."
};

export default async function ResetPasswordPage() {
  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/forgot-password");
    }
  }

  return <ResetPasswordForm />;
}
