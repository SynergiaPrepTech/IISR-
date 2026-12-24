import { z } from "zod";
import { officialContactForm } from "@/constants/api-endpoints";
export function homeEnvironment() {
  const source = z
    .enum(["api", "mock"])
    .default("mock")
    .parse(process.env.HOME_DATA_SOURCE);
  return {
    source,
    base:
      source === "api"
        ? z.httpUrl().parse(process.env.API_BASE_URL).replace(/\/+$/, "")
        : "",
  };
}
/** Submissions go to the institute's live form unless another endpoint is configured. */
export function contactEndpoint() {
  return z
    .url({ protocol: /^https?$/ })
    .parse(process.env.CONTACT_FORM_URL || officialContactForm);
}
