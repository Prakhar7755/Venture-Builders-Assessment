"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useAuthStore } from "@/stores/authStore";

export default function AuthHydrator() {
  const { data: session, status } = useSession();
  const setFromSession = useAuthStore((s) => s.setFromSession);
  const clearAuthLocal = useAuthStore((s) => s.clearAuthLocal);

  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      clearAuthLocal();
      return;
    }
    setFromSession(session);
  }, [session, status, setFromSession, clearAuthLocal]);

  return null;
}
