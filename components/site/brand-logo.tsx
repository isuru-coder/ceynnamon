import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/images/ceynavera-logo.jpeg"
      alt="Ceynavera — From Lankan lands, in trusted hands"
      width={1600}
      height={732}
      priority={priority}
      className={cn("h-auto w-auto mix-blend-multiply", className)}
    />
  );
}
