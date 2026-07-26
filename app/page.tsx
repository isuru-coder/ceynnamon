import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Leaf, PackageCheck, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import { EntryCard } from "@/components/commerce/entry-card";
import { PageHero } from "@/components/commerce/page-hero";
import { ProductCard } from "@/components/commerce/product-card";
import { SectionHeading } from "@/components/commerce/section-heading";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getFeaturedStorefrontProducts } from "@/lib/commerce/products";

export const metadata: Metadata = {
  title: "Premium Sri Lankan Ceylon Cinnamon",
  description:
    "Shop Ceynnamon for premium Sri Lankan Ceylon cinnamon sticks, powder, leaf oil, and bulk cinnamon feathering."
};

const trustItems = [
  {
    icon: Leaf,
    label: "True Ceylon Cinnamon",
    copy: "Naturally sweet, delicate Cinnamomum verum selected for low-coumarin daily use."
  },
  {
    icon: ShieldCheck,
    label: "Sri Lankan Origin",
    copy: "Sourced from Sri Lankan cinnamon-growing regions with clear lot handling."
  },
  {
    icon: Truck,
    label: "Retail and Export Supply",
    copy: "Polished consumer packs plus wholesale supply for brands, cafes, and importers."
  },
  {
    icon: PackageCheck,
    label: "Carefully packed",
    copy: "Packed in fresh, protective batches to preserve aroma, texture, and shelf appeal."
  }
];

export default async function Home() {
  const products = await getFeaturedStorefrontProducts();

  return (
    <>
      <PageHero
        eyebrow="Pure Ceylon cinnamon from Sri Lanka"
        title="Ceynnamon"
        copy="A premium Sri Lankan Ceylon cinnamon supplier for clean, fragrant, low-coumarin cinnamon. We serve wellness customers, specialty retailers, tea brands, food makers, and bulk buyers with carefully prepared Sri Lankan cinnamon."
        variant="home"
        imageSrc="/images/sri-lanka-cinnamomum-verum.jpg"
        imageAlt="Cinnamomum verum cinnamon trees growing in Sri Lanka"
        imagePosition="center"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="group rounded-full bg-gold-300 px-7 text-cinnamon-900 shadow-[0_18px_40px_rgba(0,0,0,0.18)] hover:bg-gold-100">
            <Link href="/shop">
              Shop retail products
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full border-white/35 bg-white/10 px-7 text-white backdrop-blur hover:bg-white hover:text-cinnamon-900">
            <Link href="/bulk-supply">Request bulk supply</Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-5 border-y border-white/20 py-6">
          <div>
            <p className="font-display text-3xl text-gold-300">100%</p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-50/70">True Ceylon</p>
          </div>
          <div>
            <p className="font-display text-3xl text-gold-300">LK</p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-50/70">Sri Lankan origin</p>
          </div>
          <div>
            <p className="font-display text-3xl text-gold-300">B2B</p>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-50/70">Export ready</p>
          </div>
        </div>
      </PageHero>

      <section className="border-y bg-white/80">
        <Reveal stagger className="container grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <RevealItem key={item.label} className="flex gap-3 rounded-md bg-white/70 p-4">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-100 text-cinnamon-700 ring-1 ring-gold-300/40">
                <item.icon className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-cinnamon-900">{item.label}</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <section className="container py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Choose your path"
            title="Retail rituals and commercial supply, handled with the same care."
            copy="Ceynnamon is designed for daily pantry rituals and serious ingredient sourcing. Start with polished retail packs or speak with us about documented bulk lots for your brand."
          />
        </Reveal>
        <Reveal stagger className="mt-10 grid gap-5 md:grid-cols-2">
          <EntryCard
            href="/shop"
            icon="shoppingBag"
            label="Retail"
            title="Shop Retail Products"
            copy="Explore Ceylon cinnamon sticks, fresh powder, leaf oil, and feathering in elegant packs for tea, coffee, cooking, baking, and gifting."
          />
          <EntryCard
            href="/bulk-supply"
            icon="building"
            label="Wholesale and export"
            title="Request Bulk Supply Quote"
            copy="Request cinnamon feathering, quills, powder, or leaf oil for tea, spice, wellness, food-service, private-label, and export programs."
          />
        </Reveal>
      </section>

      <section className="container py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Signature products"
            title="Four core Ceylon cinnamon formats for premium buyers."
            action={
              <Button asChild variant="outline">
                <Link href="/shop">
                  View all
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            }
          />
        </Reveal>
        <Reveal stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </Reveal>
      </section>

      <section className="bg-cinnamon-900 text-cinnamon-50">
        <Reveal className="container grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-300">
              Quality promise
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Gentle sweetness, clear origin, careful handling.
            </h2>
          </div>
          <div className="space-y-8 text-cinnamon-100">
            <p className="text-lg leading-8">
              Ceylon cinnamon should smell elegant, not harsh. Our process
              focuses on traceable Sri Lankan lots, proper curing, clean packing,
              and practical documentation for retail and wholesale customers.
            </p>
            <Separator className="bg-cinnamon-700" />
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                "Low-coumarin Ceylon variety",
                "Small-batch packing",
                "Bulk documentation on request",
                "Retail and wholesale batches"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-300 text-cinnamon-900">
                    <Check className="h-4 w-4" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container grid gap-10 py-16 sm:py-20 md:grid-cols-[1fr_0.86fr] md:items-center lg:py-24">
        <Reveal stagger className="grid gap-4 sm:grid-cols-2">
          {[
            ["Low coumarin", "Naturally gentler than cassia cinnamon for daily pantry use."],
            ["Fragrant lots", "Selected for sweet aroma, thin bark, and clean finish."],
            ["Retail polish", "Premium packaging and clear product storytelling."],
            ["Bulk clarity", "Sampling, grade guidance, and export documentation support."]
          ].map(([title, copy]) => (
            <RevealItem key={title} className="rounded-md border bg-white p-6 shadow-sm">
              <Sparkles className="mb-5 h-5 w-5 text-gold-500" />
              <h3 className="font-display text-2xl text-cinnamon-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
            </RevealItem>
          ))}
        </Reveal>
        <Reveal preset="slide-left">
          <div className="flex gap-1 text-gold-500">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-4xl leading-tight text-cinnamon-900">
            Clean, aromatic, and beautifully packed. Ceynnamon feels like a
            pantry staple with the discipline of an export brand.
          </blockquote>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Buyer note
          </p>
        </Reveal>
      </section>
    </>
  );
}





