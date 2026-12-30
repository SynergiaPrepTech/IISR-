import { membersEnvironment } from "@/config/env.config";
import { thinkTankSchema } from "@/features/think-tank/schemas/think-tank.schema";
import type { Person } from "@/features/think-tank/types/think-tank.types";
import { requestData } from "@/lib/api-client";

/** Relative to API_BASE_URL. See docs/api-integration.md. */
const endpoint = "/governing-body";

/** The governing body uses the same record for each person as the think tank. */
export async function loadGoverningBody(): Promise<Person[]> {
  const { source, base } = membersEnvironment();
  return source === "mock"
    ? thinkTankSchema.parse(
        (await import("../data/governing-body.data")).governingBodyData,
      )
    : (await requestData(base + endpoint, thinkTankSchema)).data;
}
/** Read on every visit, so that changes made by an admin appear at once.
    Null means the members could not be loaded. An empty list means there are none. */
export async function getGoverningBody() {
  try {
    return await loadGoverningBody();
  } catch (error) {
    console.error(
      "Governing body unavailable",
      error instanceof Error ? error.message : "Error",
    );
    return null;
  }
}
