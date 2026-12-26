import type { Metadata } from "next";
import { FadeUp } from "@/components/animations/FadeUp";
import { display, ruled, wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { RulesRegulations } from "@/features/about/components/RulesRegulations";
import { ruleChapters, rulesNote } from "@/features/about/data/rules.data";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
const title = "Rules & regulations | " + site.name + " (IISRR)";
const description =
  "Important points from the rules and regulations of IISRR: definitions, membership, types of membership and cessation.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};
export default function RulesRegulationsPage() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-[22px] grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>
            Rules &amp; regulations
          </h1>
          <p className="text-text-secondary animate-rise-in max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            Important points from the rules of the society: the terms they use, who may
            join and the types of membership.
          </p>
        </div>
      </section>
      <RulesRegulations chapters={ruleChapters} note={rulesNote} />
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
