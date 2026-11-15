import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getStorefrontProducts } from "@/lib/commerce/products";
import { shopifyCollectionUrl } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Ceylon Cinnamon Product Portfolio",
  description: "Explore Ceynavera Ceylon cinnamon sticks, gift cartons, powder tins and leaf oil from Sri Lanka."
};

export default async function ShopPage() {
  const products = await getStorefrontProducts();

  return (
    <>
      <section className="relative overflow-hidden border-b border-cinnamon-200 bg-[#efe1cf]">
        <div className="container grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal preset="slide-up" className="relative z-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cinnamon-500">Product portfolio</p>
            <h1 className="mt-5 font-display text-6xl leading-[0.9] text-cinnamon-900 sm:text-7xl lg:text-8xl">
              Ceylon cinnamon, beautifully expressed.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-cinnamon-800/70">
              Discover four formats shaped for modern shelves, everyday rituals and thoughtful gifting. When you are ready to buy, our secure Shopify store handles the retail order.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full px-7">
              <a href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Visit the Shopify store <ArrowUpRight className="ml-2 h-4 w-4" /></a>
            </Button>
          </Reveal>
          <Reveal preset="scale" className="relative min-h-[390px] lg:min-h-[520px]">
            <Image src="/images/ceynavera-heritage-pouches.png" alt="Ceynavera Ceylon cinnamon heritage pouches" fill priority className="rounded-[2rem] object-cover shadow-premium" sizes="(min-width: 1024px) 55vw, 100vw" />
          </Reveal>
        </div>
      </section>

      <section className="container py-20 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cinnamon-500">The collection</p>
          <h2 className="mt-4 font-display text-5xl leading-tight text-cinnamon-900 sm:text-6xl">One origin, designed for different rituals.</h2>
        </Reveal>
        <Reveal stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </Reveal>
      </section>

      <section className="border-y border-cinnamon-200/70 bg-cinnamon-900 text-white">
        <Reveal className="container grid gap-8 py-16 md:grid-cols-3 lg:py-20" stagger>
          {[
            ["Portfolio here", "Use this website to understand our brand, formats, origin and product stories."],
            ["Retail on Shopify", "Current pricing, availability, payment and fulfilment live in our dedicated store."],
            ["Bulk with our team", "Commercial orders stay consultative so grade, quantity, packing and destination are aligned."]
          ].map(([title, copy]) => (
            <div key={title} className="border-l border-cinnamon-600 pl-6">
              <h3 className="font-display text-3xl">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-cinnamon-100/70">{copy}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
