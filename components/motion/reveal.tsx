"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import {
  fadeIn,
  revealItem,
  scaleIn,
  slideIn,
  staggerChildren,
  viewportReveal
} from "@/lib/animation";

type RevealPreset = "fade" | "slide-up" | "slide-down" | "slide-left" | "slide-right" | "scale";

type RevealProps = {
  children: ReactNode;
  preset?: RevealPreset;
  stagger?: boolean;
  delay?: number;
} & Omit<HTMLMotionProps<"div">, "as" | "children" | "initial" | "animate" | "whileInView" | "variants">;

function presetVariants(preset: RevealPreset): Variants {
  switch (preset) {
    case "slide-down":
      return slideIn("down");
    case "slide-left":
      return slideIn("left");
    case "slide-right":
      return slideIn("right");
    case "scale":
      return scaleIn;
    case "fade":
      return fadeIn;
    case "slide-up":
    default:
      return slideIn("up");
  }
}

export function Reveal({
  children,
  preset = "slide-up",
  stagger = false,
  delay = 0,
  ...props
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const variants = stagger ? staggerChildren(delay) : presetVariants(preset);

  if (prefersReducedMotion) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportReveal}
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  ...props
}: Omit<HTMLMotionProps<"div">, "children" | "variants"> & { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div variants={revealItem} {...props}>
      {children}
    </motion.div>
  );
}
