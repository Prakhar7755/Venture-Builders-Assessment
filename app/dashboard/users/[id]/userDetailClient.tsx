"use client";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { DummyJsonUser } from "@/lib/dummyjson";
import { useUsersStore } from "@/stores/usersStore";

export default function UserDetailClient({ id }: { id: number }) {
  const fetchUser = useUsersStore((s) => s.fetchUser);
  const loading = useUsersStore((s) => s.loading);
  const error = useUsersStore((s) => s.error);
  const [user, setUser] = useState<DummyJsonUser | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchUser(id)
      .then((u) => {
        if (!cancelled) setUser(u);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [fetchUser, id]);

  return (
    <Box>
      <Button component={Link} href="/dashboard/users" sx={{ mb: 2 }}>
        Back to Users
      </Button>

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}

      {loading && !user ? <CircularProgress size={24} /> : null}

      {user ? (
        <Card>
          <CardContent>
            <Typography
              variant="h5"
              component="h1"
              sx={{ mb: 2, fontWeight: 700 }}
            >
              {user.firstName} {user.lastName}
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary">
                  Email
                </Typography>
                <Typography>{user.email ?? "-"}</Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary">
                  Phone
                </Typography>
                <Typography>{user.phone ?? "-"}</Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary">
                  Gender
                </Typography>
                <Typography>{user.gender ?? "-"}</Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography variant="body2" color="text.secondary">
                  Company
                </Typography>
                <Typography>{user.company?.name ?? "-"}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ) : null}
    </Box>
  );
}
