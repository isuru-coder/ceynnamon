import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { CheckboxField, Field, TextArea, TextInput } from "@/components/admin/admin-fields";
import { createTestimonialAction } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Testimonial Management",
  description: "Manage Ceynavera testimonials."
};

async function getTestimonials() {
  if (!hasSupabaseAdminEnv()) return [];
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("testimonials").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data as Tables<"testimonials">[];
}

export default async function AdminTestimonialsPage() {
  const user = await requireAdmin();
  const testimonials = await getTestimonials();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Testimonials</p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">Customer proof.</h1>
      </div>
      <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
        <div className="grid gap-4">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white">
              <CardContent className="p-5">
                <h2 className="font-display text-2xl text-cinnamon-900">{testimonial.customer_name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{testimonial.quote}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-500">{testimonial.is_active ? "Active" : "Hidden"} | {testimonial.is_featured ? "Featured" : "Standard"}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="bg-white">
          <CardContent className="p-6">
            <h2 className="font-display text-3xl text-cinnamon-900">Create testimonial</h2>
            <form action={createTestimonialAction} className="mt-6 grid gap-4">
              <Field label="Customer name"><TextInput name="customer_name" required /></Field>
              <Field label="Customer title"><TextInput name="customer_title" /></Field>
              <Field label="Company"><TextInput name="company_name" /></Field>
              <Field label="Quote"><TextArea name="quote" rows={5} /></Field>
              <Field label="Rating"><TextInput name="rating" type="number" defaultValue={5} /></Field>
              <CheckboxField name="is_featured" label="Featured" />
              <CheckboxField name="is_active" label="Active" defaultChecked />
              <Button className="w-fit">Create testimonial</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}
