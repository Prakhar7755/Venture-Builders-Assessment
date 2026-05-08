import axios from "axios";

export const dummyJson = axios.create({
  baseURL: "https://dummyjson.com",
});

export type DummyJsonLoginResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender?: string;
  image?: string;
  token: string;
};

export async function login(username: string, password: string) {
  const { data } = await dummyJson.post<DummyJsonLoginResponse>("/auth/login", {
    username,
    password,
  });
  return data;
}

export type DummyJsonCompany = {
  name?: string;
  title?: string;
  department?: string;
};

export type DummyJsonUser = {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age?: number;
  gender?: string;
  email?: string;
  phone?: string;
  username?: string;
  image?: string;
  company?: DummyJsonCompany;
  address?: Record<string, unknown>;
};

export type DummyJsonUsersResponse = {
  users: DummyJsonUser[];
  total: number;
  skip: number;
  limit: number;
};

export async function listUsers(params: { limit: number; skip: number }) {
  const { data } = await dummyJson.get<DummyJsonUsersResponse>("/users", {
    params,
  });
  return data;
}

export async function searchUsers(params: {
  q: string;
  limit: number;
  skip: number;
}) {
  const { data } = await dummyJson.get<DummyJsonUsersResponse>("/users/search", {
    params,
  });
  return data;
}

export async function getUser(id: number) {
  const { data } = await dummyJson.get<DummyJsonUser>(`/users/${id}`);
  return data;
}

export type DummyJsonProduct = {
  id: number;
  title: string;
  description?: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  brand?: string;
  category: string;
  thumbnail?: string;
  images?: string[];
};

export type DummyJsonProductsResponse = {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
};

export async function listProducts(params: { limit: number; skip: number }) {
  const { data } = await dummyJson.get<DummyJsonProductsResponse>("/products", {
    params,
  });
  return data;
}

export async function searchProducts(params: {
  q: string;
  limit: number;
  skip: number;
}) {
  const { data } = await dummyJson.get<DummyJsonProductsResponse>(
    "/products/search",
    { params }
  );
  return data;
}

export async function listProductsByCategory(params: {
  category: string;
  limit: number;
  skip: number;
}) {
  const { category, ...rest } = params;
  const { data } = await dummyJson.get<DummyJsonProductsResponse>(
    `/products/category/${encodeURIComponent(category)}`,
    { params: rest }
  );
  return data;
}

export async function getProduct(id: number) {
  const { data } = await dummyJson.get<DummyJsonProduct>(`/products/${id}`);
  return data;
}

export async function getCategories() {
  const { data } = await dummyJson.get<string[]>("/products/categories");
  return data;
}

