import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { PageHero } from "@/components/commerce/page-hero";
import { getStorefrontProducts } from "@/lib/commerce/products";
import { shopifyCollectionUrl } from "@/lib/shopify";
import { whatsappMessages, whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Ceylon Cinnamon Product Portfolio",
  description: "Explore Ceynavera Ceylon cinnamon sticks, gift cartons, powder tins and leaf oil from Sri Lanka."
};

export default async function ShopPage() {
  const products = await getStorefrontProducts();
  return (
    <>
      <PageHero eyebrow="Product portfolio" title="The Ceylon collection."
        copy="Hand-rolled cinnamon sticks, copper-finished powder tins, aromatic leaf oil and a carton made for gifting. Explore the formats, then visit our Shopify store for pricing and availability."
        imageSrc="/images/ceynavera-heritage-pouches.png" imageAlt="Ceynavera heritage pouches filled with Ceylon cinnamon sticks">
        <div className="flex flex-wrap gap-3">
          <a className="house-button brass" href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Visit the retail store</a>
          <a className="house-button glass" href={whatsappUrl(whatsappMessages.retail)} target="_blank" rel="noreferrer">
            <MessageCircle className="mr-2 inline h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
      </PageHero>
      <section className="house-wrap chapter">
        <div className="chapter-heading"><div><p className="eyeline">The collection</p><h2>One origin,<br /><em>four expressions.</em></h2></div></div>
        <div className="portfolio-grid">{products.map(product => <ProductCard key={product.slug} product={product} />)}</div>
      </section>
      <section className="bg-cinnamon-900 text-white">
        <div className="house-wrap grid gap-8 py-16 md:grid-cols-3">
          {[
            ["Product portfolio", "Find the grade, format and origin details behind each product."],
            ["Retail on Shopify", "Our dedicated store handles pricing, availability, payment and fulfilment."],
            ["Bulk with our team", "Discuss samples, quantities, packing and destination with the trade team."]
          ].map(([title, copy]) => <div key={title} className="border-l border-white/25 pl-6">
            <h3 className="font-display text-3xl">{title}</h3><p className="mt-3 max-w-sm leading-7 text-white/70">{copy}</p>
          </div>)}
        </div>
      </section>
    </>
  );
}
