import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/images/ceynnamon-logo.png"
      alt="Ceynnamon"
      width={878}
      height={290}
      priority={priority}
      className={cn("h-auto w-auto", className)}
    />
  );
}
