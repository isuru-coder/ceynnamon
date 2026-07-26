import type { ReactNode } from "react";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  image?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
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
  media,
  children,
  className
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "container grid gap-10 py-12 sm:py-16 md:grid-cols-[0.86fr_1.14fr] md:items-center md:py-20",
        !image && "md:grid-cols-1",
        className
      )}
    >
      <Reveal className="max-w-2xl self-center" preset="slide-up">
        <Badge className="mb-5 border-gold-300/70 bg-white/90 px-3 py-1 text-[0.7rem] uppercase tracking-[0.2em] text-cinnamon-700 shadow-sm">
          {eyebrow}
        </Badge>
        <h1 className="font-display text-5xl leading-[0.94] text-cinnamon-900 sm:text-6xl md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg md:text-xl">
          {copy}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </Reveal>
      {media ? (
        media
      ) : image ? (
        <ParallaxImage
          src={imageSrc}
          alt={imageAlt}
          imagePosition={imagePosition}
          priority
          sizes="(min-width: 768px) 54vw, 100vw"
          className="min-h-[340px] rounded-md border border-cinnamon-100 bg-white shadow-premium sm:min-h-[440px] md:min-h-[590px]"
        >
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cinnamon-900/72 via-cinnamon-900/14 to-transparent p-5 sm:p-7">
            <Reveal className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white" preset="fade">
              <span className="rounded-full border border-white/35 bg-white/12 px-3 py-2 backdrop-blur">
                Sri Lankan origin
              </span>
              <span className="rounded-full border border-white/35 bg-white/12 px-3 py-2 backdrop-blur">
                Retail and export supply
              </span>
            </Reveal>
          </div>
        </ParallaxImage>
      ) : null}
    </section>
  );
}


