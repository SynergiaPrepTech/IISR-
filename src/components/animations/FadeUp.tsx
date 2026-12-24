"use client";
import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
export function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const { ref, state } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal reveal-up"
      data-reveal={state}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
