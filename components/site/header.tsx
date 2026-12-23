import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { MobileMenu } from "@/components/site/mobile-menu";
import { shopifyCollectionUrl } from "@/lib/shopify";

const navItems = [
  { href: "/shop", label: "Products" },
  { href: "/about", label: "Our story" },
  { href: "/quality-process", label: "Our process" },
  { href: "/bulk-supply", label: "Bulk supply" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="house-header">
      <div className="house-wrap house-navigation">
        <Link href="/" className="house-wordmark" aria-label="Ceynavera home">
          <Image src="/images/ceynavera-wordmark.webp" alt="Ceynavera" width={180} height={54} priority />
        </Link>
        <nav aria-label="Main navigation" className="house-nav-links">
          {navItems.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <a className="store-link" href={shopifyCollectionUrl} target="_blank" rel="noreferrer"><ShoppingBag size={15} /> Shop online</a>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
