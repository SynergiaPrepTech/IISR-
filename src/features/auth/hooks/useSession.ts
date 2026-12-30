"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { restoreSession } from "../services/auth.service";
export function useSession() {
  const session = useAuthStore((state) => state.session);
  useEffect(() => {
    void restoreSession();
  }, []);
  return session;
}
