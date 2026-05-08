# Admin dashboard MVP built with Next.js (App Router), NextAuth, Zustand, MUI, and the public DummyJSON REST API

## Getting Started

### 1) Install

```bash
bun install
```

### 2) Environment variables

Create `.env.local` in the project root:

```bash
NEXTAUTH_SECRET=your-random-secret
NEXTAUTH_URL=http://localhost:3000
```

### 3) Run dev

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Demo login

DummyJSON provides demo credentials; the login screen is prefilled for convenience:

- Username: `kminchelle`
- Password: `0lelplR`

## Tech Notes

### Why Zustand (vs Redux) for this assignment

Zustand is small and simple for small–medium apps, and it supports async actions directly inside the store (no extra boilerplate like reducers/actions). This keeps the MVP clean and readable while still centralizing auth/users/products state.

### Caching strategy

Users and products list results are cached in Zustand using a **query-keyed in-memory cache** (keyed by search/category/limit/skip). This avoids repeat API calls when navigating back to a previously visited list state, improving perceived performance and reducing unnecessary network usage.
