"use client";

import Link from "next/link";
import { ArrowRight, Building2, ShoppingBag } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { revealItem } from "@/lib/animation";

const icons = {
  building: Building2,
  shoppingBag: ShoppingBag
};

type EntryCardProps = {
  href: string;
  icon: keyof typeof icons;
  label: string;
  title: string;
  copy: string;
};

export function EntryCard({ href, icon, label, title, copy }: EntryCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = icons[icon];

  return (
    <motion.div
      variants={revealItem}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -8,
              boxShadow: "0 24px 60px rgba(66, 35, 26, 0.12)"
            }
      }
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={href}
        className="group block h-full rounded-md border border-cinnamon-100 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-gold-300 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-100 text-cinnamon-800 ring-1 ring-gold-300/40 transition duration-500 group-hover:bg-cinnamon-800 group-hover:text-white">
            <Icon className="h-5 w-5" />
          </span>
          <ArrowRight className="h-5 w-5 text-cinnamon-400 transition duration-500 group-hover:translate-x-1 group-hover:text-cinnamon-800" />
        </div>
        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
          {label}
        </p>
        <h3 className="mt-3 font-display text-3xl leading-tight text-cinnamon-900 sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
          {copy}
        </p>
      </Link>
    </motion.div>
  );
}
