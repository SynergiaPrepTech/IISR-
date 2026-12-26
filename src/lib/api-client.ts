import { z } from "zod";
import type { ApiResponse } from "@/types/api.types";
export class ApiError extends Error {
  constructor(
    message: string,
    /** Set when the server answered with an error. */
    readonly status?: number,
    readonly body?: unknown,
  ) {
    super(message);
  }
}
export function requestData<T>(
  url: string,
  schema: z.ZodType<T>,
  init?: Parameters<typeof requestJson>[2],
): Promise<ApiResponse<T>> {
  return requestJson(url, z.object({ data: schema }), init);
}
export async function requestJson<T>(
  url: string,
  schema: z.ZodType<T>,
  {
    timeout = 6000,
    headers,
    ...init
  }: Omit<RequestInit, "headers"> & {
    timeout?: number;
    headers?: Record<string, string>;
  } = {},
): Promise<T> {
  try {
    const response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(timeout),
      headers: { Accept: "application/json", ...headers },
      cache: "no-store",
    });
    if (!response.ok)
      throw new ApiError(
        "HTTP " + response.status,
        response.status,
        await response.json().catch(() => null),
      );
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
