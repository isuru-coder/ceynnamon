"use server";

import { redirect } from "next/navigation";
import { getSiteUrl, hasSupabaseEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type AuthFormState = {
  message: string;
  success?: boolean;
};

function safeRedirectTo(value: FormDataEntryValue | null) {
  const redirectTo = String(value ?? "/checkout");

  if (!redirectTo.startsWith("/") || redirectTo.startsWith("//")) {
    return "/checkout";
  }

  return redirectTo;
}

function credentialsFromForm(formData: FormData) {
  return {
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? "")
  };
}

export async function customerLoginAction(
  _state: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  if (!hasSupabaseEnv()) {
    return { message: "Supabase Auth is not configured yet." };
  }

  const { email, password } = credentialsFromForm(formData);
  const redirectTo = safeRedirectTo(formData.get("redirectTo"));

  if (!email || !password) {
    return { message: "Email and password are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    return { message: error.message };
  }

  redirect(redirectTo);
}

export async function customerSignupAction(
  _state: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  if (!hasSupabaseEnv()) {
    return { message: "Supabase Auth is not configured yet." };
  }

  const { email, password } = credentialsFromForm(formData);
  const redirectTo = safeRedirectTo(formData.get("redirectTo"));

  if (!email || !password) {
    return { message: "Email and password are required." };
  }

  if (password.length < 6) {
    return { message: "Use a password with at least 6 characters." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password
  });

  if (error) {
    return { message: error.message };
  }

  if (!data.session) {
    return {
      message:
        "Account created. Please confirm your email, then sign in to continue checkout."
    };
  }

  redirect(redirectTo);
}

export async function customerForgotPasswordAction(
  _state: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  if (!hasSupabaseEnv()) {
    return { message: "Supabase Auth is not configured yet." };
  }

  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    return { message: "Email address is required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getSiteUrl()}/auth/callback?next=/reset-password`
  });

  if (error) {
    return { message: error.message };
  }

  return {
    success: true,
    message:
      "Password reset email sent. Open the secure link in your inbox to create a new password."
  };
}

export async function customerResetPasswordAction(
  _state: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  if (!hasSupabaseEnv()) {
    return { message: "Supabase Auth is not configured yet." };
  }

  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!password || !confirmPassword) {
    return { message: "New password and confirmation are required." };
  }

  if (password.length < 6) {
    return { message: "Use a password with at least 6 characters." };
  }

  if (password !== confirmPassword) {
    return { message: "Passwords do not match." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password
  });

  if (error) {
    return { message: error.message };
  }

  redirect("/login?passwordReset=success");
}
