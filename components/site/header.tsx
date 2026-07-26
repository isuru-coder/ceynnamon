import Link from "next/link";
import { Menu } from "lucide-react";
import { CartButton } from "@/components/commerce/cart-button";
import { AuthStatus } from "@/components/site/auth-status";
import { BrandLogo } from "@/components/site/brand-logo";
import { Button } from "@/components/ui/button";
import { hasSupabaseEnv } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/bulk-supply", label: "Bulk" },
  { href: "/about", label: "About" },
  { href: "/quality-process", label: "Quality" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export async function Header() {
  let initialUser = null;

  if (hasSupabaseEnv()) {
    const supabase = await createClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    initialUser = user ? { id: user.id, email: user.email } : null;
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between gap-5">
        <Link href="/" className="shrink-0" aria-label="Ceynnamon home">
          <BrandLogo priority className="h-12 max-w-[168px] sm:h-14 sm:max-w-[196px]" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-cinnamon-800">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <AuthStatus initialUser={initialUser} />
          <CartButton />
        </div>
      </div>
    </header>
  );
}
