import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe2,
  HandHeart,
  Leaf,
  PackageCheck,
  Sparkles
} from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { SectionHeading } from "@/components/commerce/section-heading";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getFeaturedStorefrontProducts } from "@/lib/commerce/products";
import { shopifyCollectionUrl } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Ceylon Cinnamon, Considered Differently",
  description:
    "Explore Ceynavera's Ceylon cinnamon portfolio from Sri Lanka, shop retail through Shopify, or request commercial bulk supply."
};

const principles = [
  { icon: Leaf, title: "True Ceylon", copy: "Cinnamomum verum, grown and prepared in Sri Lanka." },
  { icon: HandHeart, title: "Trusted hands", copy: "Respect for the people and craft behind every quill." },
  { icon: PackageCheck, title: "Shelf considered", copy: "Refined formats designed for modern retail and gifting." },
  { icon: Globe2, title: "Trade ready", copy: "A clear route for samples, wholesale and export conversations." }
];

export default async function Home() {
  const products = await getFeaturedStorefrontProducts();

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-cinnamon-200/70 bg-[#f7ecdc]">
        <div className="absolute inset-0 heritage-grid opacity-40" />
        <div className="container relative grid min-h-[calc(100svh-5.25rem)] items-center gap-10 py-14 lg:grid-cols-[0.92fr_1.08fr] lg:py-20">
          <Reveal preset="slide-up" className="relative z-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-cinnamon-600">
              <span className="h-px w-10 bg-cinnamon-400" /> Product of Sri Lanka
            </p>
            <h1 className="mt-7 font-display text-[clamp(3.8rem,8vw,7.6rem)] leading-[0.82] tracking-[-0.045em] text-cinnamon-900">
              Rooted in origin.<br />
              <span className="italic text-cinnamon-500">Refined</span> for today.
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-cinnamon-800/75 sm:text-lg">
              Ceynavera brings the quiet craft of Ceylon cinnamon into a modern
              portfolio of sticks, powder, leaf oil and giftable formats — from
              Lankan lands, in trusted hands.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="group rounded-full px-7">
                <Link href="/shop">
                  Explore the portfolio
                  <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-cinnamon-300 bg-white/45 px-7">
                <a href={shopifyCollectionUrl} target="_blank" rel="noreferrer">
                  Shop retail <ArrowUpRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
            <div className="mt-11 flex flex-wrap gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.14em] text-cinnamon-600">
              {["Ceylon origin", "Retail portfolio", "Bulk supply"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5" />{item}</span>
              ))}
            </div>
          </Reveal>

          <Reveal preset="scale" delay={0.12} className="relative min-h-[470px] lg:min-h-[680px]">
            <div className="absolute left-[8%] top-[8%] h-[84%] w-[84%] rounded-[50%] bg-[radial-gradient(circle,rgba(255,250,241,0.95),rgba(220,175,126,0.18)_55%,transparent_72%)]" />
            <div className="product-float absolute inset-0">
              <Image
                src="/images/ceynavera-gift-carton.png"
                alt="Ceynavera Ceylon cinnamon sticks gift carton"
                fill
                priority
                className="object-contain drop-shadow-[0_35px_38px_rgba(82,42,20,0.25)]"
                sizes="(min-width: 1024px) 54vw, 100vw"
              />
            </div>
            <div className="absolute bottom-[7%] right-[2%] rounded-full border border-white/80 bg-white/75 px-5 py-3 text-xs font-bold uppercase tracking-[0.17em] text-cinnamon-700 shadow-premium backdrop-blur">
              Hand rolled · 50 g
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-cinnamon-100 bg-white/80">
        <Reveal stagger className="container grid gap-px py-7 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <RevealItem key={item.title} className="flex gap-4 border-cinnamon-100 px-4 py-4 lg:border-r lg:last:border-r-0">
              <item.icon className="mt-1 h-5 w-5 shrink-0 text-cinnamon-500" />
              <div>
                <h2 className="text-sm font-semibold text-cinnamon-900">{item.title}</h2>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.copy}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <section className="container py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="The Ceynavera collection"
            title="One origin. Four considered expressions."
            copy="A focused product portfolio shaped around how Ceylon cinnamon is enjoyed, gifted and brought to market. Product discovery happens here; secure retail checkout is handled by our Shopify store."
            action={
              <Button asChild variant="outline" className="rounded-full">
                <a href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Shop on Shopify <ArrowUpRight className="ml-2 h-4 w-4" /></a>
              </Button>
            }
          />
        </Reveal>
        <Reveal stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </Reveal>
      </section>

      <section className="overflow-hidden bg-cinnamon-900 text-cinnamon-50">
        <div className="container grid min-h-[720px] gap-12 py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-28">
          <Reveal preset="slide-right" className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-cinnamon-700 bg-cinnamon-800">
            <Image
              src="/images/ceynavera-heritage-pouches.png"
              alt="Ceynavera heritage Ceylon cinnamon pouch collection"
              fill
              className="object-cover transition duration-1000 hover:scale-[1.025]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal preset="slide-left" className="max-w-xl lg:pl-10">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold-300">Our point of view</p>
            <h2 className="mt-6 font-display text-5xl leading-[0.95] sm:text-6xl">
              Heritage is not a styling cue. It is the source.
            </h2>
            <p className="mt-7 text-base leading-8 text-cinnamon-100/75 sm:text-lg">
              Ceylon cinnamon is a Sri Lankan craft before it becomes a pantry
              ingredient. Ceynavera protects that story with thoughtful sourcing,
              restrained packaging and honest product language.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {["Thin, layered true cinnamon quills", "Warm sweetness without cassia harshness", "Formats for shelf, gifting and formulation", "Commercial conversations with real context"].map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-6 text-cinnamon-100/80">
                  <Sparkles className="mt-1 h-4 w-4 shrink-0 text-gold-300" />{item}
                </div>
              ))}
            </div>
            <Button asChild variant="secondary" className="mt-10 rounded-full px-6">
              <Link href="/about">Read our story <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="container py-20 lg:py-28">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cinnamon-500">Two clear ways to buy</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-tight text-cinnamon-900 sm:text-6xl">
            A beautiful portfolio, with the right path behind every order.
          </h2>
        </Reveal>
        <Reveal stagger className="mt-12 grid gap-6 md:grid-cols-2">
          <RevealItem className="group relative min-h-[500px] overflow-hidden rounded-[2rem] bg-[#efe0cd] p-8 sm:p-10">
            <Image src="/images/ceynavera-cinnamon-tins.png" alt="Ceynavera Ceylon cinnamon powder tins" fill className="object-cover transition duration-1000 group-hover:scale-[1.035]" sizes="(min-width: 768px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-cinnamon-900/90 via-cinnamon-900/10 to-transparent" />
            <div className="absolute inset-x-8 bottom-8 text-white sm:inset-x-10 sm:bottom-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">Retail</p>
              <h3 className="mt-3 font-display text-4xl">Shop with ease on Shopify.</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/75">Pricing, availability, payment and fulfilment are handled in our dedicated online store.</p>
              <Button asChild className="mt-6 rounded-full bg-white text-cinnamon-900 hover:bg-cinnamon-50"><a href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Open Shopify store <ArrowUpRight className="ml-2 h-4 w-4" /></a></Button>
            </div>
          </RevealItem>
          <RevealItem className="group relative min-h-[500px] overflow-hidden rounded-[2rem] bg-[#efe0cd] p-8 sm:p-10">
            <Image src="/images/ceynavera-leaf-oil.png" alt="Ceynavera cinnamon leaf oil portfolio" fill className="object-cover transition duration-1000 group-hover:scale-[1.035]" sizes="(min-width: 768px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-cinnamon-900/90 via-cinnamon-900/10 to-transparent" />
            <div className="absolute inset-x-8 bottom-8 text-white sm:inset-x-10 sm:bottom-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">Bulk & trade</p>
              <h3 className="mt-3 font-display text-4xl">Start with a real supply conversation.</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/75">Tell us your format, quantity, destination and packing needs. We will shape the right quote.</p>
              <Button asChild variant="secondary" className="mt-6 rounded-full"><Link href="/bulk-supply">Request bulk supply <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </div>
          </RevealItem>
        </Reveal>
      </section>

      <section className="border-y border-cinnamon-200/60 bg-[#efe2d2]">
        <Reveal className="container py-20 text-center lg:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cinnamon-500">From Lankan lands, in trusted hands</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-cinnamon-900 sm:text-7xl">
            Discover cinnamon with a sense of place.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-cinnamon-800/70">Explore the product portfolio, learn how true Ceylon cinnamon is made, or begin a commercial supply conversation with our Sri Lankan team.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-7"><Link href="/shop">View all products</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-cinnamon-300 bg-transparent px-7"><Link href="/contact">Contact Ceynavera</Link></Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
