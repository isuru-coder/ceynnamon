"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shopifyCollectionUrl } from "@/lib/shopify";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  items: {
    href: string;
    label: string;
  }[];
};

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") { setIsOpen(false); document.getElementById("menu-toggle")?.focus(); }
    }
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <Button
        type="button"
        id="menu-toggle"
        variant="outline"
        className="rounded-full border-[#636b5a] bg-transparent text-white hover:bg-[#34432e] hover:text-white"
        size="icon"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close mobile menu"
              className="fixed inset-0 top-[4.25rem] min-[761px]:top-[4.75rem] z-40 bg-cinnamon-900/35 backdrop-blur-[2px]"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="fixed inset-x-0 max-h-[calc(100dvh-4.75rem)] overflow-auto top-[4.25rem] min-[761px]:top-[4.75rem] z-50 border-b bg-[#f6f4eb] shadow-premium"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="container py-5">
                <div className="grid gap-2">
                  {items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-md px-4 py-3 font-medium text-cinnamon-900 transition hover:bg-cinnamon-50",
                        pathname === item.href && "bg-cinnamon-50 text-cinnamon-800"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Button asChild>
                    <a href={shopifyCollectionUrl} target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)}>Shop online</a>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/bulk-supply" onClick={() => setIsOpen(false)}>Bulk quote</Link>
                  </Button>
                </div>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
