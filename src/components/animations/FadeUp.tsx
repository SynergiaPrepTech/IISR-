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
      className="motion-screen:transition-[opacity,translate] motion-screen:delay-(--reveal-delay,0s) motion-screen:duration-700 motion-screen:ease-editorial motion-screen:data-[reveal=waiting]:translate-y-7 motion-screen:data-[reveal=waiting]:opacity-0 motion-screen:data-[reveal=waiting]:transition-none"
      data-reveal={state}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
