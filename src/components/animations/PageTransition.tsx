"use client";
import { useEffect, useRef, useState } from "react";
import { Loader } from "@/components/feedback/Loader";
import { title } from "@/components/shared/styles";
import { InstituteName } from "@/components/shared/branding/InstituteName";
const work = ["Research", "Publishing", "Education", "Social reform"];
// Runs before first paint, so a return visit in the same tab goes straight to the page.
const skipWhenSeen = `try{if(sessionStorage.getItem("iisrr-opened"))document.getElementById("opening").hidden=true;sessionStorage.setItem("iisrr-opened","1")}catch{}`;
/**
 * Opening sequence for the first visit. It is timed in CSS and never waits for JavaScript,
 * so it cannot trap the visitor. Pointer and keyboard input pass through it.
 */
export function PageTransition() {
  const opening = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let mounted = true;
    const running = opening.current?.getAnimations() ?? [];
    Promise.allSettled(running.map((animation) => animation.finished)).then(() => {
      // The first headline is timed to follow the opening, so let it land first.
      if (mounted) timer = setTimeout(() => setFinished(true), 1000);
    });
    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, []);
  if (finished) return null;
  return (
    <>
      <div
        ref={opening}
        id="opening"
        className="animate-opening-lift border-institute-primary bg-warm-cream pointer-events-none fixed inset-0 z-30 grid place-content-center justify-items-center gap-[22px] border-b-4 p-6 text-center motion-reduce:hidden"
        aria-hidden
        suppressHydrationWarning
      >
        <Loader />
        <p
          className={`${title} animate-rise-in text-title text-text-primary max-w-[64ch]`}
        >
          <InstituteName />
        </p>
        <ul className="flex flex-wrap justify-center gap-x-[26px] gap-y-1 text-[0.9375rem] font-semibold">
          {work.map((item, i) => (
            <li
              key={item}
              className="animate-opening-item bg-[linear-gradient(var(--color-institute-primary),var(--color-institute-primary))] bg-size-[100%_2px] bg-bottom-left bg-no-repeat pb-1"
              style={{ animationDelay: `${0.45 + i * 0.25}s` }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <script dangerouslySetInnerHTML={{ __html: skipWhenSeen }} />
    </>
  );
}
