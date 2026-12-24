import Image from "next/image";
import { Action } from "@/components/shared/CallToAction";
import { HeroBackground } from "./HeroBackground";
import type { Home } from "../types/home.types";
import { links } from "@/config/site.config";
export function HeroSection({
  slides,
  journal,
  about,
}: Pick<Home, "slides" | "journal" | "about">) {
  return (
    <section className="hero">
      <Image
        className="backdrop"
        src={about.src}
        fill
        sizes="100vw"
        alt=""
        loading="eager"
      />
      <div className="wrap frontispiece intro">
        <h1>
          <span>Research</span> <span>with a</span> <em>public purpose.</em>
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
        <HeroBackground slides={slides} />
      </div>
    </section>
  );
}
