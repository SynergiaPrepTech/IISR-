"use client";
import { motion, useReducedMotion } from "motion/react";
export function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="reveal"
      initial={false}
      whileInView={reduced ? undefined : { y: [34, 0], opacity: [0.35, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
