/**
 * Browser requests to the IISRR backend for accounts and enrollments. The access token is
 * kept in memory only. The refresh token is a cookie that scripts cannot read.
 */
import { z } from "zod";
import { accountApiUrl } from "@/config/public-env.config";
import { accountEndpoints } from "@/constants/api-endpoints";
import { ApiError } from "./api-client";

const rejection = z.object({
  code: z.string(),
  message: z.string(),
  errors: z.array(z.object({ field: z.string(), message: z.string() })).optional(),
});
const tokenSchema = z.object({ accessToken: z.string() });
type Init = Omit<RequestInit, "headers"> & {
  headers?: Record<string, string>;
  timeout?: number;
};

/** The message and field errors are written for visitors. */
export class AccountError extends ApiError {
  constructor(
    message: string,
    status?: number,
    readonly code?: string,
    readonly fields: Record<string, string> = {},
  ) {
    super(message, status);
  }
}
/** Not signed in, or no longer allowed to be. Suspended accounts answer 403. */
export const isSignedOut = (error: unknown) =>
  error instanceof AccountError && (error.status === 401 || error.status === 403);
export const messageOf = (error: unknown) =>
  error instanceof AccountError ? error.message : "Something went wrong. Try again.";

let accessToken: string | null = null;
let refreshing: Promise<void> | null = null;
let ended = () => {};
export function setAccessToken(token: string | null) {
  accessToken = token;
}
/** Called when the backend no longer accepts the session. */
export function onSessionEnd(listener: () => void) {
  ended = listener;
}

async function send(path: string, { timeout = 20000, ...init }: Init) {
  let response: Response;
  try {
    response = await fetch(accountApiUrl + path, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(timeout),
    });
  } catch {
    throw new AccountError(
      "The server did not answer. Check your connection and try again.",
    );
  }
  if (response.ok) return response;
  const { data } = rejection.safeParse(await response.json().catch(() => null));
  throw new AccountError(
    data?.message ?? "The server could not do this. Try again in a few minutes.",
    response.status,
    data?.code,
    Object.fromEntries((data?.errors ?? []).map((e) => [e.field, e.message])),
  );
}
async function read<T>(response: Response, schema: z.ZodType<T>) {
  const body = z
    .object({ data: schema })
    .safeParse(await response.json().catch(() => null));
  if (!body.success)
    throw new AccountError("The server sent an answer this page could not read.");
  return body.data.data;
}

async function renew() {
  const attempt = async () => {
    const response = await send(accountEndpoints.refresh, {
      method: "POST",
      credentials: "include",
    });
    accessToken = (await read(response, tokenSchema)).accessToken;
  };
  try {
    await attempt();
  } catch (error) {
    // Another tab renewed at the same moment, so the cookie is already the new one.
    if (error instanceof AccountError && error.code === "TOKEN_ALREADY_ROTATED")
      return attempt();
    throw error;
  }
}
/** Requests that need a new token at the same time share one renewal. */
export function refreshAccessToken() {
  refreshing ??= renew().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function sendSignedIn(path: string, init: Init) {
  const withToken = () =>
    send(path, {
      ...init,
      headers: { ...init.headers, Authorization: `Bearer ${accessToken}` },
    });
  const refresh = async () => {
    try {
      await refreshAccessToken();
    } catch (error) {
      if (isSignedOut(error)) {
        accessToken = null;
        ended();
      }
      throw error;
    }
  };
  if (!accessToken) await refresh();
  try {
    return await withToken();
  } catch (error) {
    if (!(error instanceof AccountError) || error.status !== 401) throw error;
    await refresh();
    return withToken();
  }
}

export async function accountRequest<T>(
  path: string,
  schema: z.ZodType<T>,
  {
    body,
    signedIn = true,
    ...init
  }: { body?: object; signedIn?: boolean; timeout?: number } = {},
): Promise<T> {
  // A form keeps its own content type, because the browser adds the boundary to it.
  const form = body instanceof FormData;
  const request: Init = {
    ...init,
    method: body ? "POST" : "GET",
    headers: {
      Accept: "application/json",
      ...(body && !form ? { "Content-Type": "application/json" } : {}),
    },
    body: form ? body : body && JSON.stringify(body),
    // Only the sign-in routes read or set the cookie.
    credentials: path.startsWith("/auth/") ? "include" : "omit",
  };
  return read(await (signedIn ? sendSignedIn : send)(path, request), schema);
}

/** A private file, such as the notes of a course. It needs the token, so it cannot be a plain link. */
export async function accountFile(path: string): Promise<Blob> {
  // Long enough for 20 MB on a slow connection.
  const response = await sendSignedIn(path, { credentials: "omit", timeout: 180000 });
  return response.blob();
}
