import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { site } from "@/config/site.config";
import { display, ruled, wrap } from "@/components/shared/styles";
import { FadeUp } from "@/components/animations/FadeUp";
import { CollaborationSection } from "@/features/home/components/CollaborationSection";
import { ThinkTankDirectory } from "@/features/think-tank/components/ThinkTankDirectory";
import {
  ThinkTankLoading,
  ThinkTankUnavailable,
} from "@/features/think-tank/components/ThinkTankStatus";
import { getThinkTank } from "@/features/think-tank/services/think-tank.service";
const title = "Think Tank | " + site.name + " (IISRR)";
const description =
  "The scholars and professionals who advise IISRR and edit its research journal.";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: site.logo },
  openGraph: { title, description, type: "website" },
};
async function People() {
  await connection();
  const people = await getThinkTank();
  return people?.length ? (
    <ThinkTankDirectory people={people} />
  ) : (
    <ThinkTankUnavailable empty={people !== null} />
  );
}
export default function ThinkTank() {
  return (
    <>
      <section className="bg-ivory">
        <div
          className={`${wrap} max-phone:grid-cols-[1fr] max-phone:gap-[22px] grid grid-cols-[1fr_1fr] items-end gap-[7%] py-[clamp(3rem,5vw,5rem)]`}
        >
          <h1 className={`${display} ${ruled} animate-rule-in`}>Think Tank</h1>
          <p className="text-text-secondary max-w-[64ch] font-serif text-[clamp(1.3rem,1.75vw,1.8rem)] leading-[1.3] font-[420] tracking-[-0.02em] text-pretty">
            The scholars and professionals who advise the institute and edit its research
            journal.
          </p>
        </div>
      </section>
      <div className={`${wrap} pb-section pt-[clamp(2.5rem,4vw,4rem)]`}>
        <Suspense fallback={<ThinkTankLoading />}>
          <People />
        </Suspense>
      </div>
      <FadeUp>
        <CollaborationSection />
      </FadeUp>
    </>
  );
}
