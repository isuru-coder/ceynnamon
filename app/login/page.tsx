import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/auth/customer-auth-form";
import { hasSupabaseEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Customer Login",
  description:
    "Sign in to Ceynavera with Supabase Auth to save your cart and complete retail checkout."
};

type LoginPageProps = {
  searchParams?: Promise<{
    redirectTo?: string;
    passwordReset?: string;
  }>;
};

function safeRedirectTo(value?: string) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/checkout";
  }

  return value;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = safeRedirectTo(params?.redirectTo);

  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (user) {
      redirect(redirectTo);
    }
  }

  return <SignInForm passwordReset={params?.passwordReset === "success"} redirectTo={redirectTo} />;
}
