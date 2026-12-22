"use client";
import { links } from "@/config/site.config";
export function ErrorState() {
  return (
    <section className="wrap space" role="alert">
      <h1>Homepage unavailable</h1>
      <p>
        We couldn’t load the institute’s updates.{" "}
        <button onClick={() => window.location.reload()}>Try again</button> or visit the{" "}
        <a href={links.journal}>journal</a> and{" "}
        <a href={links.guide}>author guidelines</a>.
      </p>
    </section>
  );
}
