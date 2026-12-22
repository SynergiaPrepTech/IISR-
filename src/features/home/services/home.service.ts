import { cacheLife } from "next/cache";
import { homeEnvironment } from "@/config/env.config";
import { endpoints } from "@/constants/api-endpoints";
import { requestData } from "@/lib/api-client";
import { homeSchema, type Home } from "../types/home.types";

export async function loadHome(): Promise<Home> {
  const { source, base } = homeEnvironment();
  const data =
    source === "mock"
      ? homeSchema.parse((await import("../data/home.data")).homeData)
      : (await requestData(base + endpoints.homepage, homeSchema)).data;
  data.announcements.sort((a, b) => b.date.localeCompare(a.date));
  data.articles.sort((a, b) => b.date.localeCompare(a.date));
  return data;
}
export async function getHomePageData() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 900 });
  return loadHome();
}
