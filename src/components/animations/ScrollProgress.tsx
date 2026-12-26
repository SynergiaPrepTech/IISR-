"use client";
import { motion, useScroll } from "motion/react";
/** A line along the masthead showing how far down the page the reader is. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.span
      aria-hidden
      className="bg-text-primary absolute inset-x-0 -bottom-0.5 h-0.5 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
