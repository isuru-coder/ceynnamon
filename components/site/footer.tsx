import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";
import { Button } from "@/components/ui/button";
import { shopifyCollectionUrl } from "@/lib/shopify";

export function Footer() {
  return (
    <footer className="border-t border-cinnamon-700 bg-cinnamon-900 text-cinnamon-50">
      <div className="container grid gap-12 py-14 lg:grid-cols-[1.1fr_1fr_0.8fr] lg:py-20">
        <div>
          <Link href="/" className="inline-flex rounded-sm bg-[#fbf6ef] px-4 py-2" aria-label="Ceynavera home">
            <BrandLogo className="h-16 max-w-[220px]" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-cinnamon-100/75">
            From Lankan lands, in trusted hands. A considered portfolio of true
            Ceylon cinnamon for retail shelves and commercial supply.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm">
          <div className="grid content-start gap-3 text-cinnamon-100/70">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Explore</p>
            <Link href="/shop" className="hover:text-white">Product portfolio</Link>
            <Link href="/about" className="hover:text-white">Our story</Link>
            <Link href="/quality-process" className="hover:text-white">Quality & process</Link>
            <Link href="/blog" className="hover:text-white">Journal</Link>
          </div>
          <div className="grid content-start gap-3 text-cinnamon-100/70">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Work with us</p>
            <Link href="/bulk-supply" className="hover:text-white">Bulk supply</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <a href={shopifyCollectionUrl} target="_blank" rel="noreferrer" className="inline-flex items-center hover:text-white">
              Shopify store <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Sri Lanka</p>
          <p className="mt-4 text-sm leading-7 text-cinnamon-100/70">
            No 230, Near Junior School<br />Yatagala, Uragasmanhandiya<br />Karandeniya, Sri Lanka
          </p>
          <div className="mt-5 flex gap-2">
            <Button asChild size="icon" variant="secondary">
              <a href="mailto:info@ceynnamonglobal.com" aria-label="Email Ceynavera"><Mail className="h-4 w-4" /></a>
            </Button>
          </div>
        </div>
      </div>
      <div className="border-t border-cinnamon-700/70">
        <div className="container flex flex-col gap-2 py-5 text-xs text-cinnamon-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ceynavera. All rights reserved.</p>
          <p>Cinnamomum verum · Product of Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
