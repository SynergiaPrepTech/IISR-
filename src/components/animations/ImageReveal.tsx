"use client";
import { useReveal } from "@/hooks/useReveal";
const sheet = [
  "motion-screen:transition-[clip-path] motion-screen:duration-[950ms] motion-screen:ease-editorial motion-screen:[clip-path:inset(0)]",
  "motion-screen:group-data-[reveal=waiting]/reveal:transition-none motion-screen:group-data-[reveal=waiting]/reveal:[clip-path:inset(0_0_100%_0)]",
  "[&_img]:w-full [&_img]:object-cover scroll-driven:[&_img]:animate-photo-drift scroll-driven:[&_img]:[animation-timeline:view()]",
].join(" ");

/** Uncovers a photograph once, like a sheet being drawn back. */
export function ImageReveal({ children }: { children: React.ReactNode }) {
  const { ref, state } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="group/reveal overflow-hidden" data-reveal={state}>
      <div className={sheet}>{children}</div>
    </div>
  );
}
