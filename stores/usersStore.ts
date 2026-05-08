import { create } from "zustand";
import type { DummyJsonUser, DummyJsonUsersResponse } from "@/lib/dummyjson";
import { getUser, listUsers, searchUsers } from "@/lib/dummyjson";

type UsersQuery = { q?: string; limit: number; skip: number };

type UsersState = {
  listCache: Record<string, DummyJsonUsersResponse>;
  detailById: Record<number, DummyJsonUser>;
  loading: boolean;
  error: string | null;
  fetchUsers: (query: UsersQuery) => Promise<DummyJsonUsersResponse>;
  fetchUser: (id: number) => Promise<DummyJsonUser>;
};

function keyForUsers(query: UsersQuery) {
  return `users:${query.q ?? ""}:${query.limit}:${query.skip}`;
}

// Caching note:
// Query-keyed in-memory caching avoids repeat API calls when you navigate away and back
// to a list page (or revisit the same pagination/search state).
export const useUsersStore = create<UsersState>((set, get) => ({
  listCache: {},
  detailById: {},
  loading: false,
  error: null,
  fetchUsers: async (query) => {
    const key = keyForUsers(query);
    const cached = get().listCache[key];
    if (cached) return cached;

    set({ loading: true, error: null });
    try {
      const data =
        query.q && query.q.trim()
          ? await searchUsers({
              q: query.q.trim(),
              limit: query.limit,
              skip: query.skip,
            })
          : await listUsers({ limit: query.limit, skip: query.skip });
      set((s) => ({
        loading: false,
        listCache: { ...s.listCache, [key]: data },
      }));
      return data;
    } catch (e: any) {
      set({ loading: false, error: "Failed to load users." });
      throw e;
    }
  },
  fetchUser: async (id) => {
    const cached = get().detailById[id];
    if (cached) return cached;
    set({ loading: true, error: null });
    try {
      const data = await getUser(id);
      set((s) => ({
        loading: false,
        detailById: { ...s.detailById, [id]: data },
      }));
      return data;
    } catch (e: any) {
      set({ loading: false, error: "Failed to load user." });
      throw e;
    }
  },
}));

