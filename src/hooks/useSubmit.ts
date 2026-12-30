"use client";
import { useState } from "react";
import { AccountError, messageOf } from "@/lib/account-client";
/** Runs one request at a time and keeps the reason when it fails. */
export function useSubmit() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function submit(
    work: () => Promise<unknown>,
    onFields?: (fields: Record<string, string>) => void,
  ) {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      await work();
    } catch (reason) {
      setError(messageOf(reason));
      if (reason instanceof AccountError) onFields?.(reason.fields);
    } finally {
      setPending(false);
    }
  }
  return { pending, error, submit, clear: () => setError(null) };
}
