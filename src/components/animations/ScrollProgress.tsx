"use client";
import { motion, useScroll } from "motion/react";
/** A line along the masthead showing how far down the page the reader is. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.span aria-hidden className="read-line" style={{ scaleX: scrollYProgress }} />
  );
}
