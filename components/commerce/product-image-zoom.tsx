"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProductImageZoomProps = {
  src: string;
  alt: string;
  imagePosition?: string;
  priority?: boolean;
};

export function ProductImageZoom({
  src,
  alt,
  imagePosition = "center",
  priority = false
}: ProductImageZoomProps) {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", closeOnEscape);
    }

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      <div className="group relative overflow-hidden rounded-md bg-cinnamon-50 shadow-premium">
        <button
          type="button"
          className="relative block aspect-[4/5] w-full p-3 sm:aspect-[5/4] sm:p-5 md:aspect-[0.94] lg:aspect-[0.98]"
          aria-label="Zoom product image"
          onClick={() => setIsOpen(true)}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-contain transition duration-700 ease-out group-hover:scale-[1.03]"
            style={{ objectPosition: imagePosition }}
            sizes="(min-width: 1024px) 48vw, (min-width: 768px) 52vw, 100vw"
          />
          <span className="absolute inset-0 bg-cinnamon-900/0 transition group-hover:bg-cinnamon-900/10" />
        </button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="absolute bottom-4 right-4 shadow-sm"
          onClick={() => setIsOpen(true)}
        >
          <Maximize2 className="mr-2 h-4 w-4" />
          Zoom
        </Button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="fixed inset-0 z-[80] bg-cinnamon-900/85 p-4 backdrop-blur-sm sm:p-6"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-label="Product image zoom"
          >
            <button
              type="button"
              aria-label="Close zoomed image"
              className="absolute inset-0 cursor-zoom-out"
              onClick={() => setIsOpen(false)}
            />
            <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center justify-center">
              <div className="relative h-full max-h-[88vh] w-full overflow-hidden rounded-md bg-white shadow-premium">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <Button
                type="button"
                size="icon"
                variant="secondary"
                className="absolute right-3 top-3 shadow-sm sm:right-5 sm:top-5"
                aria-label="Close zoomed image"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
