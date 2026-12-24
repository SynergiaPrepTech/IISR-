import { z } from "zod";
import type { ApiResponse } from "@/types/api.types";
export class ApiError extends Error {}
export function requestData<T>(
  url: string,
  schema: z.ZodType<T>,
): Promise<ApiResponse<T>> {
  return requestJson(url, z.object({ data: schema }));
}
export async function requestJson<T>(
  url: string,
  schema: z.ZodType<T>,
  { timeout = 6000, ...init }: RequestInit & { timeout?: number } = {},
): Promise<T> {
  try {
    const response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(timeout),
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) throw new ApiError("HTTP " + response.status);
    const result = schema.safeParse(await response.json());
    if (!result.success) throw new ApiError("Invalid response schema");
    return result.data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(
      error instanceof SyntaxError
        ? "Invalid JSON"
        : typeof error === "object" &&
            error !== null &&
            "name" in error &&
            error.name === "TimeoutError"
          ? "Request timed out"
          : "Network error",
    );
  }
}
