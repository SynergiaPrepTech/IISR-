import { connection } from "next/server";
import { heroEnvironment } from "@/config/env.config";
import { endpoints } from "@/constants/api-endpoints";
import { requestData } from "@/lib/api-client";
import { homeSchema, type HeroSlide } from "../types/home.types";

/** The slides that admins manage, or null while the homepage data supplies them. */
export async function loadHeroSlides(): Promise<HeroSlide[] | null> {
  const { source, base } = heroEnvironment();
  if (source === "mock") return null;
  return (await requestData(base + endpoints.heroSlides, homeSchema.shape.slides)).data;
}
/** Read on every visit, so that a change appears at once. The hero carries the page's
    heading, so if the request fails the homepage keeps its own slides. */
export async function getHeroSlides(homepage: HeroSlide[]) {
  await connection();
  try {
    return (await loadHeroSlides()) ?? homepage;
  } catch (error) {
    console.error(
      "Hero slides unavailable",
      error instanceof Error ? error.message : "Error",
    );
    return homepage;
  }
}
