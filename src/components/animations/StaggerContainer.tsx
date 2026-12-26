"use client";
import { useReveal } from "@/hooks/useReveal";
const entrance = [
  "motion-screen:[&>:not(dialog)]:transition-[opacity,translate] motion-screen:[&>:not(dialog)]:delay-(--reveal-delay,0s) motion-screen:[&>:not(dialog)]:duration-700 motion-screen:[&>:not(dialog)]:ease-editorial",
  "motion-screen:data-[reveal=waiting]:[&>:not(dialog)]:translate-y-7 motion-screen:data-[reveal=waiting]:[&>:not(dialog)]:opacity-0 motion-screen:data-[reveal=waiting]:[&>:not(dialog)]:transition-none",
  "motion-screen:*:nth-2:[--reveal-delay:0.08s] motion-screen:*:nth-3:[--reveal-delay:0.16s] motion-screen:*:nth-[n+4]:[--reveal-delay:0.24s]",
].join(" ");
/** Brings its direct children in one after another. */
export function StaggerContainer({
  children,
  className = "",
  list = false,
}: {
  children: React.ReactNode;
  className?: string;
  list?: boolean;
}) {
  const { ref, state } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      role={list ? "list" : undefined}
      className={`${entrance} ${className}`.trim()}
      data-reveal={state}
    >
      {children}
    </div>
  );
}
