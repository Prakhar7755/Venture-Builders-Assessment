"use client";

import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";
import AuthHydrator from "@/components/AuthHydrator";

const theme = createTheme();

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthHydrator />
        {children}
      </ThemeProvider>
    </SessionProvider>
  );
}

