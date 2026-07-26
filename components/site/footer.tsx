import Link from "next/link";
import { BrandLogo } from "@/components/site/brand-logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container grid gap-10 py-12 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Link href="/" className="inline-flex" aria-label="Ceynnamon home">
            <BrandLogo className="h-16 max-w-[224px]" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            Premium Sri Lankan Ceylon cinnamon for kitchens, rituals, and
            considered daily wellness.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-start">
          <div>
            <p className="text-sm font-semibold text-cinnamon-900">
              Join the first harvest list
            </p>
            <div className="mt-3 flex gap-2">
              <Input
                type="email"
                placeholder="you@example.com"
                aria-label="Email address"
              />
              <Button>Join</Button>
            </div>
          </div>
          <div className="grid max-w-xs gap-2 text-sm text-muted-foreground">
            <Link href="/shop" className="hover:text-cinnamon-800">
              Shop
            </Link>
            <Link href="/bulk-supply" className="hover:text-cinnamon-800">
              Bulk supply
            </Link>
            <Link href="/quality-process" className="hover:text-cinnamon-800">
              Quality and process
            </Link>
            <Link href="/contact" className="hover:text-cinnamon-800">
              Contact
            </Link>
            <p className="pt-2">
              No 230, Near Junior School
              <br />
              Yatagala, Uragasmanhandiya
              <br />
              Karandeniya, Sri Lanka
              <br />
              info@ceynnamonglobal.com
              <br />
              +94 765 477 557 / +94 717 402 537
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
