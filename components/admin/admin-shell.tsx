import Link from "next/link";
import type { ReactNode } from "react";
import { BarChart3, Boxes, FileText, MessageSquareText, Settings, ShieldCheck, Star } from "lucide-react";
import { logoutAction } from "@/app/admin/login/actions";
import { BrandLogo } from "@/components/site/brand-logo";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/products", label: "Products", icon: Boxes },
  { href: "/admin/orders", label: "Orders", icon: ShieldCheck },
  { href: "/admin/bulk-inquiries", label: "Bulk inquiries", icon: MessageSquareText },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminShell({
  children,
  userEmail
}: {
  children: ReactNode;
  userEmail?: string | null;
}) {
  return (
    <section className="container py-10">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-md border bg-white p-4 shadow-sm">
          <Link href="/admin" className="inline-flex" aria-label="Ceynavera admin dashboard">
            <BrandLogo className="h-12 max-w-[178px]" />
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{userEmail}</p>
          <nav className="mt-6 grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-cinnamon-900"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <form action={logoutAction} className="mt-6">
            <Button className="w-full" variant="outline">
              Sign out
            </Button>
          </form>
        </aside>
        <div>{children}</div>
      </div>
    </section>
  );
}
