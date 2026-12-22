import { z } from "zod";
import type { ApiResponse } from "@/types/api.types";
export class ApiError extends Error {}
export async function requestData<T>(
  url: string,
  schema: z.ZodType<T>,
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(6000),
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) throw new ApiError("HTTP " + response.status);
    const result = z.object({ data: schema }).safeParse(await response.json());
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
