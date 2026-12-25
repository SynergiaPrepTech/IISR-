"use client";
import { useEffect, useRef, useState } from "react";
import { Loader } from "@/components/feedback/Loader";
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
        className="opening"
        aria-hidden
        suppressHydrationWarning
      >
        <Loader />
        <p className="opening-name">
          <InstituteName />
        </p>
        <ul>
          {work.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <script dangerouslySetInnerHTML={{ __html: skipWhenSeen }} />
    </>
  );
}
