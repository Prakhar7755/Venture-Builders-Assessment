import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Session } from "next-auth";

type AuthUser = {
  id?: number;
  name?: string | null;
  email?: string | null;
};

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  setFromSession: (session: Session) => void;
  clearAuthLocal: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setFromSession: (session) =>
        set({
          token: session.token ?? null,
          user: session.user
            ? {
                id: session.user.id,
                name: session.user.name ?? null,
                email: session.user.email ?? null,
              }
            : null,
        }),
      clearAuthLocal: () => set({ token: null, user: null }),
    }),
    {
      name: "auth-store",
      partialize: (s) => ({ token: s.token }),
    }
  )
);

