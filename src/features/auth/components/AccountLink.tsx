"use client";
import { useSyncExternalStore } from "react";
import { UserRound } from "lucide-react";
import { accountApiUrl } from "@/config/public-env.config";
import { readHint, subscribeHint } from "../utils/hint.utils";
/** Hidden until the site is connected to the account backend. */
export function AccountLink({ className }: { className: string }) {
  const signedIn = useSyncExternalStore(subscribeHint, readHint, () => false);
  if (!accountApiUrl) return null;
  return (
    <a className={className} href={signedIn ? "/account" : "/login"}>
      <UserRound size={14} aria-hidden />
      {signedIn ? "My account" : "Sign in"}
    </a>
  );
}
