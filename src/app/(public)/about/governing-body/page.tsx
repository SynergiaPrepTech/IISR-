import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { site } from "@/config/site.config";
import { display, ruled, wrap } from "@/components/shared/styles";
import { FadeUp } from "@/components/animations/FadeUp";
import { getGoverningBody } from "@/features/about/services/about.service";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import { ThinkTankDirectory } from "@/features/think-tank/components/ThinkTankDirectory";
import {
  ThinkTankLoading,
  ThinkTankUnavailable,
} from "@/features/think-tank/components/ThinkTankStatus";
const title = "Governing body | " + site.name + " (IISRR)";
const description =
  "The office bearers and members of the governing body of IISRR, Kolkata.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};

async function Members() {
  await connection();
  const people = await getGoverningBody();
  return people?.length ? (
    <ThinkTankDirectory people={people} />
  ) : (
    <ThinkTankUnavailable empty={people !== null} />
  );
}

export default function GoverningBody() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-5.5 grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Governing body</h1>
          <p className="text-text-secondary animate-rise-in max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            The office bearers and members who govern the institute.
          </p>
        </div>
      </section>
      <div className={`${wrap} pb-section pt-[clamp(2.5rem,4vw,4rem)]`}>
        <Suspense fallback={<ThinkTankLoading />}>
          <Members />
        </Suspense>
      </div>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
