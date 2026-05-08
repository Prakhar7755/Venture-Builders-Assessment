import { create } from "zustand";
import type {
  DummyJsonProduct,
  DummyJsonProductsResponse,
} from "@/lib/dummyjson";
import {
  getCategories,
  getProduct,
  listProducts,
  listProductsByCategory,
  searchProducts,
} from "@/lib/dummyjson";

type ProductsQuery = {
  q?: string;
  category?: string;
  limit: number;
  skip: number;
};

type ProductsState = {
  listCache: Record<string, DummyJsonProductsResponse>;
  detailById: Record<number, DummyJsonProduct>;
  categories: string[];
  loading: boolean;
  error: string | null;
  fetchCategories: () => Promise<string[]>;
  fetchProducts: (query: ProductsQuery) => Promise<DummyJsonProductsResponse>;
  fetchProduct: (id: number) => Promise<DummyJsonProduct>;
};

function keyForProducts(query: ProductsQuery) {
  return `products:${query.q ?? ""}:${query.category ?? ""}:${query.limit}:${query.skip}`;
}

// Caching note:
// We cache list results per query to avoid refetching the same list state (search/category/page)
// when navigating between pages or returning back to a list.
export const useProductsStore = create<ProductsState>((set, get) => ({
  listCache: {},
  detailById: {},
  categories: [],
  loading: false,
  error: null,
  fetchCategories: async () => {
    const existing = get().categories;
    if (existing.length) return existing;
    try {
      const data = await getCategories();
      set({ categories: data });
      return data;
    } catch (e: any) {
      set({ error: "Failed to load categories." });
      throw e;
    }
  },
  fetchProducts: async (query) => {
    const key = keyForProducts(query);
    const cached = get().listCache[key];
    if (cached) return cached;

    set({ loading: true, error: null });
    try {
      const normalizedCategory =
        query.category && query.category !== "all" ? query.category : undefined;
      const normalizedQ = query.q?.trim();

      const data = normalizedCategory
        ? await listProductsByCategory({
            category: normalizedCategory,
            limit: query.limit,
            skip: query.skip,
          })
        : normalizedQ
          ? await searchProducts({
              q: normalizedQ,
              limit: query.limit,
              skip: query.skip,
            })
          : await listProducts({ limit: query.limit, skip: query.skip });

      set((s) => ({
        loading: false,
        listCache: { ...s.listCache, [key]: data },
      }));
      return data;
    } catch (e: any) {
      set({ loading: false, error: "Failed to load products." });
      throw e;
    }
  },
  fetchProduct: async (id) => {
    const cached = get().detailById[id];
    if (cached) return cached;
    set({ loading: true, error: null });
    try {
      const data = await getProduct(id);
      set((s) => ({
        loading: false,
        detailById: { ...s.detailById, [id]: data },
      }));
      return data;
    } catch (e: any) {
      set({ loading: false, error: "Failed to load product." });
      throw e;
    }
  },
}));

