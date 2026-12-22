import { z } from "zod";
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
