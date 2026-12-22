import { Action } from "@/components/shared/CallToAction";
import { HeroBackground } from "./HeroBackground";
import type { Home } from "../types/home.types";
import { links } from "@/config/site.config";
export function HeroSection({ slides, journal }: Pick<Home, "slides" | "journal">) {
  return (
    <section className="hero">
      <div className="wrap intro">
        <h1>
          Research with
          <br />a <em>public purpose.</em>
        </h1>
        <p>
          Based in Kolkata, IISRR brings researchers, educators and communities together
          through scholarship and social reform.
        </p>
        <div className="line">
          <Action variant="gold" href="#research">
            Explore Research
          </Action>
          <Action variant="outlineBtn" href={journal?.url ?? links.current}>
            Read Latest Journal
          </Action>
        </div>
      </div>
      <HeroBackground slides={slides} />
    </section>
  );
}
