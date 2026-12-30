import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { site } from "@/config/site.config";
import { display, ruled, wrap } from "@/components/shared/styles";
import { FadeUp } from "@/components/animations/FadeUp";
import { getEditorialBoard } from "@/features/journal/services/journal.service";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import { ThinkTankDirectory } from "@/features/think-tank/components/ThinkTankDirectory";
import {
  ThinkTankLoading,
  ThinkTankUnavailable,
} from "@/features/think-tank/components/ThinkTankStatus";
const title = "Editorial board | " + site.name + " (IISRR)";
const description = "The editors and advisers of the IISRR journal, Kolkata.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};

async function Members() {
  await connection();
  const people = await getEditorialBoard();
  return people?.length ? (
    <ThinkTankDirectory people={people} />
  ) : (
    <ThinkTankUnavailable empty={people !== null} />
  );
}

export default function EditorialBoard() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-5.5 grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Editorial board</h1>
          <p className="text-text-secondary animate-rise-in max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            The editors and advisers who guide the journal.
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
