import type { Metadata } from "next";
import Image from "next/image";
import { FadeUp } from "@/components/animations/FadeUp";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { display, note, ruled, wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { AimsObjectives } from "@/features/about/components/AimsObjectives";
import { aimsPhoto, objectiveChapters } from "@/features/about/data/about.data";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
const title = "Aims & objectives | " + site.name + " (IISRR)";
const description =
  "The aims and objectives of IISRR: education, research, health, relief and social reform for disadvantaged communities.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};
export default function AimsObjectivesPage() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-[22px] grid grid-cols-[1fr_1fr] items-end gap-[7%] pt-[clamp(3rem,5vw,5rem)] pb-[clamp(2rem,3.5vw,3.5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Aims &amp; objectives</h1>
          <p className="text-text-secondary animate-rise-in max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            Sixteen aims set out the institute’s purpose, from quality education and
            research to health care and social reform.
          </p>
        </div>
        <figure className={`${wrap} pb-[clamp(2rem,3.5vw,3.5rem)]`}>
          <div className="motion-screen:animate-uncover">
            <ImageReveal>
              <Image
                src={aimsPhoto.src}
                alt={aimsPhoto.alt}
                width={aimsPhoto.width}
                height={aimsPhoto.height}
                preload
                sizes="(max-width: 700px) 160vw, 90vw"
                className="max-phone:aspect-[1.5] max-phone:object-[40%_50%] aspect-[2.8]"
              />
            </ImageReveal>
          </div>
          <figcaption className={`${note} mt-2.5 text-balance`}>
            {aimsPhoto.caption}
          </figcaption>
        </figure>
      </section>
      <AimsObjectives chapters={objectiveChapters} />
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
