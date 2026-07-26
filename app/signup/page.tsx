import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignUpForm } from "@/components/auth/customer-auth-form";
import { hasSupabaseEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Create Customer Account",
  description:
    "Create a Ceynnamon customer account with Supabase Auth to save your cart and complete retail checkout."
};

type SignupPageProps = {
  searchParams?: Promise<{
    redirectTo?: string;
  }>;
};

function safeRedirectTo(value?: string) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/checkout";
  }

  return value;
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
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

  return <SignUpForm redirectTo={redirectTo} />;
}
