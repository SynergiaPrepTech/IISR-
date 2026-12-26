"use client";
import { button, link, prose, serif, wrap } from "@/components/shared/styles";
import { links } from "@/config/site.config";
const inline = "inline font-semibold underline";
export function ErrorState() {
  return (
    <section className={`${wrap} py-section`} role="alert">
      <h1 className={`${serif} leading-[1.1] font-[550]`}>Homepage unavailable</h1>
      <p className={`${prose} text-prose`}>
        We couldn’t load the institute’s updates.{" "}
        <button
          className={`${button} ${inline}`}
          onClick={() => window.location.reload()}
        >
          Try again
        </button>{" "}
        or visit the{" "}
        <a className={`${link} ${inline}`} href={links.journal}>
          journal
        </a>{" "}
        and{" "}
        <a className={`${link} ${inline}`} href={links.guide}>
          author guidelines
        </a>
        .
      </p>
    </section>
  );
}
