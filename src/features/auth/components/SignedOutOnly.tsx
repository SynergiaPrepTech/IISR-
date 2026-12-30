"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { nextPath } from "../utils/next-path.utils";
import { SessionScope } from "./SessionGate";
function Leave() {
  const router = useRouter();
  const next = nextPath(useSearchParams().get("next"));
  useEffect(() => router.replace(next), [router, next]);
  return <p role="status">You are signed in. Opening the page.</p>;
}
/** Around the sign-in forms. Once there is a session it moves on to the `next` page. */
export function SignedOutOnly({ children }: { children: React.ReactNode }) {
  return <SessionScope>{(account) => (account ? <Leave /> : children)}</SessionScope>;
}
