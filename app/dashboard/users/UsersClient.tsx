"use client";

import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import type { DummyJsonUser } from "@/lib/dummyjson";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useUsersStore } from "@/stores/usersStore";

const UserRow = memo(function UserRow({
  user,
  onClick,
}: {
  user: DummyJsonUser;
  onClick: (id: number) => void;
}) {
  const name = `${user.firstName} ${user.lastName}`;
  return (
    <TableRow hover sx={{ cursor: "pointer" }} onClick={() => onClick(user.id)}>
      <TableCell>{name}</TableCell>
      <TableCell>{user.email ?? "-"}</TableCell>
      <TableCell>{user.gender ?? "-"}</TableCell>
      <TableCell>{user.phone ?? "-"}</TableCell>
      <TableCell>{user.company?.name ?? "-"}</TableCell>
    </TableRow>
  );
});

export default function UsersClient() {
  const router = useRouter();
  const fetchUsers = useUsersStore((s) => s.fetchUsers);
  const loading = useUsersStore((s) => s.loading);
  const error = useUsersStore((s) => s.error);

  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q, 350);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);

  const [data, setData] = useState<{
    users: DummyJsonUser[];
    total: number;
  }>({ users: [], total: 0 });

  const skip = page * limit;

  useEffect(() => {
    let cancelled = false;
    fetchUsers({ q: debouncedQ, limit, skip })
      .then((res) => {
        if (cancelled) return;
        setData({ users: res.users, total: res.total });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [fetchUsers, debouncedQ, limit, skip]);

  useEffect(() => {
    setPage(0);
  }, [debouncedQ, limit]);

  const onRowClick = useCallback(
    (id: number) => router.push(`/dashboard/users/${id}`),
    [router]
  );

  const rows = useMemo(() => data.users, [data.users]);

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 2, fontWeight: 700 }}>
        Users
      </Typography>

      <TextField
        label="Search users"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        fullWidth
        sx={{ mb: 2 }}
      />

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}

      <Paper>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Company</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((u) => (
                <UserRow key={u.id} user={u} onClick={onRowClick} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={data.total}
          page={page}
          onPageChange={(_, nextPage) => setPage(nextPage)}
          rowsPerPage={limit}
          onRowsPerPageChange={(e) => setLimit(parseInt(e.target.value, 10))}
          rowsPerPageOptions={[10, 20, 30]}
        />
      </Paper>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
          <CircularProgress size={24} />
        </Box>
      ) : null}
    </Box>
  );
}
