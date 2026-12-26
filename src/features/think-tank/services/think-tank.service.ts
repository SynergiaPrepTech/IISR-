import { cacheLife } from "next/cache";
import { apiEnvironment } from "@/config/env.config";
import { requestData } from "@/lib/api-client";
import { thinkTankSchema } from "../schemas/think-tank.schema";
import type { Person } from "../types/think-tank.types";

/** Relative to API_BASE_URL. See docs/api-integration.md. */
const endpoint = "/think-tank";

export async function loadThinkTank(): Promise<Person[]> {
  const { source, base } = apiEnvironment();
  return source === "mock"
    ? thinkTankSchema.parse((await import("../data/think-tank.data")).thinkTankData)
    : (await requestData(base + endpoint, thinkTankSchema)).data;
}
async function getCached() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 900 });
  return loadThinkTank();
}
/** Null means the people could not be loaded. An empty list means there are none. */
export async function getThinkTank() {
  try {
    return await getCached();
  } catch (error) {
    console.error(
      "Think tank unavailable",
      error instanceof Error ? error.message : "Error",
    );
    return null;
  }
}
