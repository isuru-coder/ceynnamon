import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { BulkInquiryAdminForm } from "@/components/admin/status-forms";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Bulk Inquiries Admin",
  description:
    "Review Ceynnamon wholesale and export inquiries, update status, and add internal notes."
};

async function getBulkInquiries() {
  if (!hasSupabaseAdminEnv()) return [];
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("bulk_inquiries")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Tables<"bulk_inquiries">[];
}

export default async function AdminBulkInquiriesPage() {
  const user = await requireAdmin();
  const inquiries = await getBulkInquiries();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Bulk inquiries</p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">Wholesale pipeline.</h1>
      </div>
      <div className="grid gap-5">
        {inquiries.map((inquiry) => (
          <Card key={inquiry.id} className="bg-white">
            <CardContent className="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-3xl text-cinnamon-900">{inquiry.buyer_name}</h2>
                  <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-cinnamon-800">{inquiry.status}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{inquiry.company_name || "No company"} | {inquiry.country || "Country not provided"}</p>
                <div className="mt-5 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
                  <p><strong className="text-cinnamon-900">Email:</strong> {inquiry.email}</p>
                  <p><strong className="text-cinnamon-900">Phone:</strong> {inquiry.phone || "Not provided"}</p>
                  <p><strong className="text-cinnamon-900">Product:</strong> {inquiry.product_interest}</p>
                  <p><strong className="text-cinnamon-900">Quantity:</strong> {inquiry.quantity || "Not provided"}</p>
                  <p><strong className="text-cinnamon-900">Packaging:</strong> {inquiry.packaging_requirement || "To discuss"}</p>
                  <p><strong className="text-cinnamon-900">Delivery/export:</strong> {inquiry.delivery_requirement || "To discuss"}</p>
                </div>
                {inquiry.message ? (
                  <p className="mt-4 rounded-md bg-cinnamon-50 p-4 text-sm leading-6 text-muted-foreground">{inquiry.message}</p>
                ) : null}
              </div>
              <BulkInquiryAdminForm inquiryId={inquiry.id} status={inquiry.status} internalNotes={inquiry.internal_notes} />
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}
