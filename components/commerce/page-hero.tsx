import type { ReactNode } from "react";
import { ParallaxImage } from "@/components/motion/parallax-image";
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

export function PageHero({ eyebrow, title, copy, image = true, imageSrc = "/images/ceylon-cinnamon-spices.jpg",
  imageAlt = "Ceylon cinnamon from Sri Lanka", imagePosition, media, children, className }: PageHeroProps) {
  return (
    <section className={cn("editorial-hero", className)}>
      <div className="house-wrap editorial-layout">
        <div className="editorial-copy">
          <p className="eyeline hero-eyeline"><span />{eyebrow}</p>
          <h1>{title}</h1><p className="editorial-description">{copy}</p>
          {children && <div className="mt-7">{children}</div>}
        </div>
        {media ?? (image && <ParallaxImage src={imageSrc} alt={imageAlt} priority imagePosition={imagePosition} sizes="(min-width: 850px) 50vw, 100vw" className="editorial-image" />)}
      </div>
    </section>
  );
}
