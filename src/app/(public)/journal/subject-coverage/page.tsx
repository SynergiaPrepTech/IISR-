import type { Metadata } from "next";
import { FadeUp } from "@/components/animations/FadeUp";
import { display, note, ruled, wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import { SubjectCoverage } from "@/features/journal/components/SubjectCoverage";
import { issn, subjectGroups } from "@/features/journal/data/journal.data";
const title = "Subject coverage | " + site.name + " (IISRR)";
const description =
  "The subjects covered by the peer-reviewed IISRR journal, from sciences and engineering to law, management and the arts.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};

export default function SubjectCoveragePage() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-5.5 grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Subject coverage</h1>
          <div className="animate-rise-in">
            <p className="text-text-secondary max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
              The institute’s peer-reviewed journal accepts research in five groups of
              subjects, from the sciences to the arts.
            </p>
            <p className={`${note} mt-3.5`}>
              Online ISSN {issn.online} · Print ISSN {issn.print}
            </p>
          </div>
        </div>
      </section>
      <SubjectCoverage groups={subjectGroups} />
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
