import { useEffect, useRef, useState } from "react";
export type RevealState = "idle" | "waiting" | "shown";
/**
 * Holds an element back only if it is still below the screen once the page is running,
 * then shows it when it is properly in view. Without JavaScript everything stays visible.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("idle");
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState((current) => (current === "waiting" ? "shown" : current));
          observer.disconnect();
        } else if (entry.boundingClientRect.top > 0) {
          setState("waiting");
        }
      },
      { rootMargin: "0px 0px -14% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, state };
}
