import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Boxes, FileText, MessageSquareText, Settings, ShieldCheck, Star } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Ceynnamon admin dashboard for products, orders, bulk inquiries, content, testimonials, and website settings."
};

const modules = [
  { href: "/admin/products", title: "Product management", copy: "Create, edit, upload images, and manage retail or bulk product fields.", icon: Boxes },
  { href: "/admin/orders", title: "Order management", copy: "Review retail orders and update fulfillment or payment status.", icon: ShieldCheck },
  { href: "/admin/bulk-inquiries", title: "Bulk inquiries", copy: "Track wholesale/export leads, internal notes, and quote status.", icon: MessageSquareText },
  { href: "/admin/blog", title: "Blog management", copy: "Create, edit, and publish Ceylon cinnamon journal posts.", icon: FileText },
  { href: "/admin/testimonials", title: "Testimonials", copy: "Manage customer proof and featured buyer notes.", icon: Star },
  { href: "/admin/settings", title: "Website settings", copy: "Maintain public CMS settings as structured JSON.", icon: Settings }
];

export default async function AdminPage() {
  const user = await requireAdmin();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
          Admin dashboard
        </p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">
          Store operations.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          Manage the retail catalog, wholesale pipeline, paid orders, CMS
          content, testimonials, and storefront settings from one clean workspace.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <Card key={module.href} className="bg-white">
            <CardContent className="p-6">
              <module.icon className="h-6 w-6 text-gold-500" />
              <h2 className="mt-5 font-display text-2xl text-cinnamon-900">
                {module.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {module.copy}
              </p>
              <Button asChild className="mt-5" variant="secondary">
                <Link href={module.href}>Open</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 rounded-md border bg-white p-6">
        <BarChart3 className="h-6 w-6 text-gold-500" />
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Access is protected with Supabase Auth. In this starter, any signed-in
          Supabase user can access admin routes; add role checks before inviting
          non-admin accounts.
        </p>
      </div>
    </AdminShell>
  );
}
