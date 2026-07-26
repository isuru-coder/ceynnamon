import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  image?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  variant?: "home" | "editorial";
  media?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  copy,
  image = true,
  imageSrc = "/images/ceylon-cinnamon-spices.jpg",
  imageAlt = "Premium Sri Lankan Ceylon cinnamon",
  imagePosition = "center",
  variant = "editorial",
  media,
  children,
  className
}: PageHeroProps) {
  if (variant === "home") {
    return (
      <section
        className={cn(
          "relative isolate min-h-[calc(100svh-5rem)] overflow-hidden border-b border-cinnamon-900/20 bg-cinnamon-900 text-white",
          className
        )}
      >
        {media ? (
          media
        ) : image ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover"
            style={{ objectPosition: imagePosition }}
            sizes="100vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(31,20,13,0.88)_0%,rgba(58,36,19,0.70)_36%,rgba(40,25,14,0.30)_68%,rgba(20,15,10,0.58)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_48%,rgba(214,170,79,0.18),transparent_30rem),linear-gradient(180deg,rgba(18,12,8,0.10),rgba(18,12,8,0.54))]" />

        <div className="container relative z-10 flex min-h-[calc(100svh-5rem)] items-center py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl" preset="slide-up">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold-300">
              {eyebrow}
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[0.9] text-cinnamon-50 sm:text-6xl md:text-7xl lg:text-8xl">
              {title}
            </h1>
            <p className="mt-7 max-w-xl text-base font-medium leading-8 text-cinnamon-50/80 sm:text-lg">
              {copy}
            </p>
            {children ? <div className="mt-9">{children}</div> : null}
          </Reveal>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden flex-col items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.32em] text-cinnamon-50/70 md:flex">
          <span>Scroll</span>
          <span className="relative h-9 w-5 rounded-full border border-cinnamon-50/50">
            <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gold-300" />
          </span>
        </div>
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b bg-[#f5ecde]",
        !image && "md:grid-cols-1",
        className
      )}
    >
      {media ? (
        media
      ) : image ? (
        <div className="absolute inset-y-0 right-0 h-full w-full md:w-[62%]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover opacity-[0.34] md:opacity-90"
            style={{ objectPosition: imagePosition }}
            sizes="(min-width: 768px) 62vw, 100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#f5ecde_0%,rgba(245,236,222,0.92)_30%,rgba(245,236,222,0.42)_58%,rgba(245,236,222,0.06)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_50%,rgba(245,236,222,0.74),transparent_23rem)] md:bg-[radial-gradient(circle_at_30%_50%,rgba(245,236,222,0.78),transparent_27rem)]" />
        </div>
      ) : null}
      <div className="container relative z-10 grid min-h-[430px] items-center py-16 sm:min-h-[520px] sm:py-20 lg:min-h-[590px] lg:py-24">
        <Reveal className="max-w-2xl" preset="slide-up">
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-gold-500">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[0.94] text-cinnamon-800 sm:text-6xl md:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            {copy}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}



