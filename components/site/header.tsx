import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { MobileMenu } from "@/components/site/mobile-menu";
import { Button } from "@/components/ui/button";
import { shopifyCollectionUrl } from "@/lib/shopify";

const navItems = [
  { href: "/shop", label: "Products" },
  { href: "/about", label: "Our story" },
  { href: "/quality-process", label: "Quality" },
  { href: "/bulk-supply", label: "Bulk supply" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cinnamon-200/60 bg-[#fbf6ef]/90 backdrop-blur-xl">
      <div className="container flex h-[5.25rem] items-center justify-between gap-5">
        <Link href="/" className="shrink-0" aria-label="Ceynavera home">
          <BrandLogo priority className="h-[3.5rem] max-w-[172px] sm:h-[4rem] sm:max-w-[198px]" />
        </Link>
        <nav className="hidden items-center gap-6 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-cinnamon-700 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-cinnamon-500">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <MobileMenu items={navItems} />
          <Button asChild className="hidden rounded-full px-5 sm:inline-flex">
            <a href={shopifyCollectionUrl} target="_blank" rel="noreferrer">
              Shop online
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
