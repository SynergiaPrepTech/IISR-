import { z } from "zod";
const address = z.url({ protocol: /^https?$/ });
const trim = (value: string) => value.replace(/\/+$/, "");
/** One switch and one base URL serve every feature. */
export function apiEnvironment() {
  const source = z
    .enum(["api", "mock"])
    .default("mock")
    .parse(process.env.HOME_DATA_SOURCE || undefined);
  return {
    source,
    base: source === "api" ? trim(address.parse(process.env.API_BASE_URL)) : "",
  };
}
/** Where the backend serves photographs, or null when no backend is configured. */
export function mediaBase() {
  if (process.env.MEDIA_BASE_URL) return trim(address.parse(process.env.MEDIA_BASE_URL));
  if (process.env.API_BASE_URL)
    return new URL(address.parse(process.env.API_BASE_URL)).origin;
  return null;
}
