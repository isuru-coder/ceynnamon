import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/commerce/page-hero";
import { SectionHeading } from "@/components/commerce/section-heading";

export const metadata: Metadata = {
  title: "Quality and Process",
  description:
    "See how Ceynavera sources, cures, grades, packs, and documents premium Sri Lankan Ceylon cinnamon."
};

export default function QualityProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality and process"
        title="From bark selection to final pack, every step protects aroma."
        copy="True Ceylon cinnamon is thin, layered, and subtle. Our quality process is designed to preserve that delicate sweetness while giving retail and bulk buyers the clarity they need."
        imageSrc="/images/sri-lanka-cinnamon-peeling.jpg"
        imageAlt="Traditional Sri Lankan Ceylon cinnamon peeling and preparation"
        imagePosition="52% center"
      />

      <section className="container py-16">
        <SectionHeading
          eyebrow="Process"
          title="A careful path from harvest to shelf."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-5">
          {[
            ["Source", "Select Sri Lankan growers and lots with clean bark and dependable aroma."],
            ["Peel", "Prepare bark while it is workable, preserving the fine layered structure."],
            ["Roll", "Shape quills by hand, then separate trims for feathering and milling."],
            ["Cure", "Dry patiently to stabilize aroma, moisture, and shelf performance."],
            ["Pack", "Batch, label, and pack for retail, food-service, or export requirements."]
          ].map(([title, copy]) => (
            <div key={title} className="rounded-md border bg-white p-6 shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-gold-500" />
              <h2 className="mt-5 font-display text-2xl text-cinnamon-900">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y bg-white/72">
        <div className="container grid gap-8 py-14 md:grid-cols-3">
          {[
            ["Sensory review", "We look for warm sweetness, clean spice notes, and a soft finish instead of harsh heat."],
            ["Traceability", "Lots are structured for batch references so future CMS and admin workflows can surface origin details."],
            ["Buyer documentation", "Bulk supply can include practical documents such as specifications, packing notes, and shipment references."]
          ].map(([title, copy]) => (
            <div key={title}>
              <h2 className="font-display text-3xl text-cinnamon-900">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


