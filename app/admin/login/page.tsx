import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Sign in to the Ceynnamon admin dashboard with Supabase Auth."
};

export default function AdminLoginPage() {
  return (
    <section className="container flex min-h-[calc(100vh-260px)] items-center justify-center py-16">
      <LoginForm />
    </section>
  );
}
