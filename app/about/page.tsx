import type { Metadata } from "next";
import { PageHero } from "@/components/commerce/page-hero";
import { SectionHeading } from "@/components/commerce/section-heading";

export const metadata: Metadata = {
  title: "About Ceynnamon",
  description:
    "Learn about Ceynnamon, a Sri Lankan Ceylon cinnamon brand built around premium sourcing, wellness rituals, and export-ready quality."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Sri Lankan cinnamon brand with a quieter standard of luxury."
        copy="Ceynnamon was created to make true Ceylon cinnamon feel as considered as the best wellness, tea, and pantry brands in the world: beautiful enough for retail, disciplined enough for commercial buyers, and honest about origin."
        imageSrc="/images/sri-lanka-cinnamomum-verum.jpg"
        imageAlt="Cinnamomum verum plants growing in Sri Lanka"
        imagePosition="center"
      />

      <section className="container grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Our point of view"
          title="Premium does not need to be loud."
          copy="For us, premium means clean aroma, careful curing, practical documentation, responsive communication, and packaging that respects the product. Ceylon cinnamon is naturally delicate. Our role is to protect that character from farm gate to final shelf."
        />
        <div className="space-y-6 text-base leading-8 text-muted-foreground">
          <p>
            Sri Lanka has supplied cinnamon to the world for generations, but
            many buyers still meet it as an anonymous commodity. Ceynnamon is
            building a brand around the details that matter: variety, grade,
            freshness, handling, and the difference between Ceylon cinnamon and
            harsher cassia substitutes.
          </p>
          <p>
            We work for two audiences at once. Retail customers get polished
            cinnamon products for tea, coffee, cooking, and gifting. Bulk buyers
            get a practical sourcing partner that understands samples, packing,
            minimums, documentation, and reliable follow-through.
          </p>
        </div>
      </section>
    </>
  );
}


