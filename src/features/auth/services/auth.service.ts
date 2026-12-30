import { z } from "zod";
import { accountEndpoints as endpoints } from "@/constants/api-endpoints";
import {
  accountRequest,
  isSignedOut,
  messageOf,
  onSessionEnd,
  refreshAccessToken,
  setAccessToken,
} from "@/lib/account-client";
import { useAuthStore } from "@/stores/auth.store";
import { accountSchema, challengeSchema, tokenSchema } from "../schemas/auth.schema";
import type {
  CodeValues,
  LoginValues,
  RegisterValues,
  Session,
} from "../types/auth.types";
import { setHint } from "../utils/hint.utils";

const post = <T>(path: string, schema: z.ZodType<T>, body: object = {}) =>
  accountRequest(path, schema, { body, signedIn: false });

function setSession(session: Session) {
  if (session.status === "user" || session.status === "guest")
    setHint(session.status === "user");
  useAuthStore.setState({ session });
}
onSessionEnd(() => setSession({ status: "guest" }));

async function load(prepare: () => Promise<void> | void) {
  try {
    await prepare();
    const account = await accountRequest(endpoints.me, accountSchema);
    setSession({ status: "user", account });
  } catch (error) {
    setSession(
      isSignedOut(error)
        ? { status: "guest" }
        : { status: "failed", message: messageOf(error) },
    );
  }
}
const signInWith = ({ accessToken }: { accessToken: string }) =>
  load(() => setAccessToken(accessToken));

let restoring: Promise<void> | null = null;
/** Picks up a session from an earlier visit, or from the journal's site. */
export function restoreSession() {
  const { status } = useAuthStore.getState().session;
  if (status === "user" || status === "guest") return Promise.resolve();
  restoring ??= load(refreshAccessToken).finally(() => {
    restoring = null;
  });
  return restoring;
}
export function retrySession() {
  setSession({ status: "loading" });
  return restoreSession();
}

export const requestRegistration = (values: RegisterValues) =>
  post(endpoints.register, challengeSchema, values);
export const requestLoginCode = (email: string) =>
  post(endpoints.loginCode, challengeSchema, { email });
export const login = async (values: LoginValues) =>
  signInWith(await post(endpoints.login, tokenSchema, values));
export const verifyRegistration = async (values: CodeValues) =>
  signInWith(await post(endpoints.verifyRegistration, tokenSchema, values));
export const verifyLoginCode = async (values: CodeValues) =>
  signInWith(await post(endpoints.verifyLoginCode, tokenSchema, values));
export async function logout() {
  await post(endpoints.logout, z.null());
  setAccessToken(null);
  setSession({ status: "guest" });
}
