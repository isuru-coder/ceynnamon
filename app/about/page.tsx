import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/commerce/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Journey | Ceynavera",
  description: "Follow Ceynavera's journey from Mr. T. H. Somaratne's first cinnamon planting in 1995 through local trade, export markets and today's product portfolio.",
};

const chapters = [
  {
    period: "1995",
    title: "The first planting",
    copy: "Mr. T. H. Somaratne cleared a few acres in his Sri Lankan village and planted cinnamon. The crop became the foundation of a business shaped by careful cultivation and hard work.",
  },
  {
    period: "The local trade",
    title: "Quality that brought buyers back",
    copy: "The business supplied cinnamon quills, leaves and cinnamon wood, known locally as kurundu dara. Returning buyers began asking for Mr. Somaratne's cinnamon because they remembered the quality of earlier orders.",
  },
  {
    period: "Beyond Sri Lanka",
    title: "Taking cinnamon further",
    copy: "The export journey reached New Zealand, Australia, Japan and Dubai in the United Arab Emirates. Each new market widened the conversation around Sri Lankan Ceylon cinnamon.",
  },
  {
    period: "Today",
    title: "Ceynavera takes shape",
    copy: "Ceynavera presents true cinnamon as sticks, powder and leaf oil, with retail products for everyday use and a direct route for wholesale buyers to evaluate samples and specifications.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our journey · Since 1995"
        title="Our roots in southern Sri Lanka."
        copy="From one village planting to a modern Ceylon cinnamon portfolio, each chapter grew from the trust earned in the one before it."
        imageSrc="/images/ceynavera-plantation-story.png"
        imageAlt="Illustrative scene of a Sri Lankan cinnamon plantation"
        imagePosition="42% center"
      />

      <section className="container grid gap-12 py-20 lg:grid-cols-[0.72fr_1.28fr] lg:py-28">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cinnamon-500">Our heritage</p>
          <h2 className="mt-5 font-display text-5xl leading-[0.95] text-cinnamon-900 sm:text-7xl">From Lankan lands, in trusted hands.</h2>
          <p className="mt-6 max-w-md text-base leading-8 text-cinnamon-800/70">Mr. Somaratne’s first planting began a journey of cultivation, local trade, export and product development. The thread through it all is the character of true Ceylon cinnamon.</p>
          <p className="mt-5 text-xs uppercase tracking-[0.16em] text-cinnamon-500">Plantation imagery is illustrative.</p>
        </Reveal>
        <div className="relative border-l border-cinnamon-200 pl-7 sm:pl-12">
          {chapters.map((chapter) => (
            <Reveal key={chapter.period} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full border-[3px] border-[#fbf6f1] bg-cinnamon-500 sm:-left-[3.4rem]" />
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-cinnamon-500">{chapter.period}</p>
              <h3 className="mt-3 font-display text-4xl leading-none text-cinnamon-900 sm:text-5xl">{chapter.title}</h3>
              <p className="mt-5 max-w-2xl text-base leading-8 text-cinnamon-800/70">{chapter.copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cinnamon-900 py-20 text-white lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal preset="slide-right" className="relative min-h-[480px] overflow-hidden rounded-[4px]">
            <Image src="/images/ceynavera-craft-process.png" alt="Illustrative image of Ceylon cinnamon quill making" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 text-[0.6rem] uppercase tracking-[0.18em] text-white/70">Illustrative process image</p>
          </Reveal>
          <Reveal preset="slide-left" className="lg:pl-8">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold-300">The work continues</p>
            <h2 className="mt-5 font-display text-5xl leading-[0.95] sm:text-7xl">The craft travels with every quill.</h2>
            <p className="mt-7 text-base leading-8 text-white/70">Our portfolio connects Sri Lanka’s cinnamon tradition with the needs of home cooks, retailers and ingredient buyers. Explore the products or tell us what your market needs.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="secondary" className="rounded-full"><Link href="/shop">Explore our cinnamon <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              <Button asChild variant="outline" className="rounded-full border-white/35 bg-transparent text-white hover:bg-white hover:text-cinnamon-900"><Link href="/bulk-supply">Talk to our trade team</Link></Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
