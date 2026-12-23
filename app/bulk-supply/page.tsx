import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BulkSupplyClient } from "@/components/bulk/bulk-supply-client";
import { PageHero } from "@/components/commerce/page-hero";
import { SectionHeading } from "@/components/commerce/section-heading";
import { whatsappMessages, whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Bulk Ceylon Cinnamon Supply",
  description:
    "Request wholesale and export supply for Sri Lankan Ceylon cinnamon quills, powder, leaf oil, and feathering."
};

export default function BulkSupplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Bulk supply"
        title="Ceylon cinnamon for trade."
        copy="Ceynavera supports tea brands, spice companies, wellness labels, food manufacturers, distributors, and private label partners with Sri Lankan Ceylon cinnamon formats prepared for commercial supply."
        imageSrc="/images/ceynavera-craft-process.png"
        imageAlt="Illustration of cinnamon quills being prepared for grading"
        imagePosition="center"
      >
        <div className="flex flex-wrap gap-3">
          <a className="house-button brass" href="#bulk-inquiry-form">Request a sample or quote</a>
          <a className="house-button glass" href={whatsappUrl(whatsappMessages.bulk)} target="_blank" rel="noreferrer">
            <MessageCircle className="mr-2 inline h-4 w-4" /> WhatsApp for bulk
          </a>
        </div>
      </PageHero>

      <section className="container py-16">
        <SectionHeading
          eyebrow="Wholesale process"
          title="From sample to shipment."
          copy="Bulk cinnamon supply works best when format, grade, packaging, destination, and documentation are aligned before a commercial quote. Our inquiry process captures the details needed to recommend the right path."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            ["1. Inquiry", "Share product format, target quantity, country, packing preference, and export needs."],
            ["2. Qualification", "We review grade, use case, lead time, and documentation needs before recommending a lot."],
            ["3. Quote", "Ceynavera sends pricing, MOQ, packing options, and sample availability for the selected format."],
            ["4. Supply", "Approved lots move into packing, shipment coordination, and export documentation support."]
          ].map(([title, copy]) => (
            <div key={title} className="rounded-md border bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-100 text-cinnamon-800">
                <ArrowRight className="h-4 w-4" />
              </div>
              <h2 className="mt-5 font-display text-2xl text-cinnamon-900">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cinnamon-900 text-cinnamon-50">
        <div className="container py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-300">
              Bulk formats
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
              Quills, powder, leaf oil, and feathering for commercial buyers.
            </h2>
            <p className="mt-4 text-base leading-7 text-cinnamon-100">
              Retail checkout is intentionally separate from bulk supply. These
              products start with quote requests so we can confirm grade, MOQ,
              export terms, and packaging before payment.
            </p>
          </div>
        </div>
      </section>

      <BulkSupplyClient />
    </>
  );
}



