"use client";

import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import Link from "next/link";
import { signOut } from "next-auth/react";
import type { ReactNode } from "react";

export default function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Admin Dashboard
          </Typography>
          <Button color="inherit" component={Link} href="/dashboard/users">
            Users
          </Button>
          <Button color="inherit" component={Link} href="/dashboard/products">
            Products
          </Button>
          <Button
            color="inherit"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3, flex: 1 }}>{children}</Container>
    </Box>
  );
}

