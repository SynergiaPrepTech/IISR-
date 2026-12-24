"use client";
import { useReveal } from "@/hooks/useReveal";
/** Uncovers a photograph once, like a sheet being drawn back. */
export function ImageReveal({ children }: { children: React.ReactNode }) {
  const { ref, state } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="image-reveal" data-reveal={state}>
      <div className="reveal image-sheet">{children}</div>
    </div>
  );
}
