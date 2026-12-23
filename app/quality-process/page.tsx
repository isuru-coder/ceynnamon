import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Droplets } from "lucide-react";
import { PageHero } from "@/components/commerce/page-hero";
import { ProcessJourney } from "@/components/home/process-journey";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/commerce/section-heading";
import { Button } from "@/components/ui/button";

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
        title="The making of a Ceylon quill."
        copy="True Ceylon cinnamon is built from delicate inner-bark layers. Follow the craft from harvested stem to finished quill, and the second journey that turns cinnamon leaves into aromatic oil."
        imageSrc="/images/ceynavera-craft-process.png"
        imageAlt="Illustrative sample showing traditional Ceylon cinnamon peeling and quill making"
        imagePosition="center"
      />

      <section className="container py-20 lg:py-28">
        <SectionHeading
          eyebrow="Stem to quill"
          title="A careful path from plantation to pack."
          copy="The sequence below follows Sri Lankan post-harvest guidance: clean mature stems, loosen and lift the inner bark, build the quill from nested pieces, then roll, air-dry, grade and pack."
        />
        <ProcessJourney />
      </section>

      <section className="border-y border-leaf-500/20 bg-[#e8ecdf]">
        <div className="container grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-28">
          <Reveal preset="slide-right">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-700 text-white"><Droplets className="h-5 w-5" /></div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.28em] text-leaf-700">Leaf to oil</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.95] text-cinnamon-900 sm:text-7xl">Steam, condensation and separation.</h2>
            <p className="mt-7 text-base leading-8 text-cinnamon-800/70">Leaves and shoots removed at harvest can be prepared for distillation. Steam passes through the leaf material and carries volatile aromatic compounds into a condenser. Cooling returns that vapour to liquid so the essential oil can be separated from the water.</p>
            <p className="mt-5 text-sm leading-7 text-cinnamon-800/60">Steam distillation remains the primary industrial extraction method described by Sri Lanka’s Department of Cinnamon Development.</p>
          </Reveal>
          <Reveal preset="slide-left" className="relative min-h-[430px] lg:min-h-[600px]">
            <div className="absolute inset-[10%] rounded-full bg-white/65 blur-3xl" />
            <Image src="/images/ceynavera-leaf-oil.png" alt="Ceynavera cinnamon leaf oil retail packaging" fill className="object-contain drop-shadow-[0_35px_35px_rgba(41,53,35,.22)]" sizes="(min-width: 1024px) 52vw, 100vw" />
          </Reveal>
        </div>
      </section>

      <section className="bg-white/72">
        <div className="container grid gap-8 py-20 md:grid-cols-3 lg:py-24">
          {[
            ["Sensory review", "We look for warm sweetness, clean spice notes, and a soft finish instead of harsh heat."],
            ["Visible product", "Our stick packs let buyers inspect the fine bark layers that distinguish a true Ceylon cinnamon quill."],
            ["Buyer documentation", "Trade buyers can request the current product specification, available formats and applicable facility documentation."]
          ].map(([title, copy]) => (
            <div key={title} className="border-t border-cinnamon-300 py-6">
              <CheckCircle2 className="h-5 w-5 text-gold-500" />
              <h2 className="font-display text-3xl text-cinnamon-900">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-cinnamon-200 bg-[#f8f1e8]">
        <div className="container grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cinnamon-500">Research basis</p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-cinnamon-800/65">Process language was developed from the Sri Lanka Department of Cinnamon Development’s post-harvest guidance and the Export Development Board’s Ceylon Cinnamon processor guide. These links describe industry guidance; they are not claims of certification for Ceynavera.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline" className="rounded-full"><a href="https://cinnamon.gov.lk/about-cinnamon/post-harvest-technology/" target="_blank" rel="noreferrer">Post-harvest guidance <ArrowUpRight className="ml-2 h-4 w-4" /></a></Button>
            <Button asChild className="rounded-full"><Link href="/bulk-supply">Request product documents</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}


