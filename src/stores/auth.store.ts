import { create } from "zustand";
import type { Session } from "@/features/auth/types/auth.types";
/** Changed only by the auth service. */
export const useAuthStore = create<{ session: Session }>(() => ({
  session: { status: "loading" },
}));
