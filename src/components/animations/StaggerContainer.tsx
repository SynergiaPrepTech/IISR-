"use client";
import { useReveal } from "@/hooks/useReveal";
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
      className={`stagger ${className}`.trim()}
      data-reveal={state}
    >
      {children}
    </div>
  );
}
