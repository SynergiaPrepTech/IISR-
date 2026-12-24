"use client";
import { useEffect } from "react";
/**
 * Sections that stream in are missing when the browser first looks for the URL's anchor.
 * Rendered beside them, this goes there once they exist, unless the visitor has scrolled.
 */
export function HashTarget() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && window.scrollY === 0)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return null;
}
