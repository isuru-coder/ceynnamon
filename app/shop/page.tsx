import type { Metadata } from "next";
import { PageHero } from "@/components/commerce/page-hero";
import { ProductCard } from "@/components/commerce/product-card";
import { SectionHeading } from "@/components/commerce/section-heading";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { getStorefrontProducts } from "@/lib/commerce/products";

export const metadata: Metadata = {
  title: "Shop Ceylon Cinnamon",
  description:
    "Shop Ceynnamon Ceylon cinnamon sticks, powder, cinnamon leaf oil, and cinnamon feathering from Sri Lanka."
};

export default async function ShopPage() {
  const products = await getStorefrontProducts();

  return (
    <>
      <PageHero
        eyebrow="Shop"
        title="Premium Ceylon cinnamon for daily use and refined shelves."
        copy="Choose retail-ready cinnamon formats prepared for wellness rituals, kitchens, gifting, and ingredient discovery. Every product is built around the softer sweetness of true Sri Lankan Ceylon cinnamon."
        imageSrc="/images/ceylon-cinnamon-peels.jpg"
        imageAlt="Sri Lankan Ceylon cinnamon peels prepared for premium products"
        imagePosition="center"
      />

      <section className="container py-16">
        <Reveal>
          <SectionHeading
            eyebrow="The collection"
            title="Cinnamon sticks, powder, leaf oil, and feathering."
            copy="Start with a single pouch for your morning tea or explore ingredient formats suitable for sampling before a larger supply conversation."
          />
        </Reveal>
        <Reveal stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </Reveal>
      </section>

      <section className="border-y bg-white/72">
        <Reveal stagger className="container grid gap-6 py-12 md:grid-cols-3">
          {[
            ["Packed close to order", "Small retail batches help preserve aroma and reduce stale inventory."],
            ["Clear product formats", "Each listing explains use cases, size, and sourcing notes without vague wellness claims."],
            ["Bulk path available", "Retail products can lead into documented supply discussions for brands and food makers."]
          ].map(([title, copy]) => (
            <RevealItem key={title}>
              <h2 className="font-display text-2xl text-cinnamon-900">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </>
  );
}


