import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { login } from "@/lib/dummyjson";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const username = credentials?.username?.trim();
        const password = credentials?.password;
        if (!username || !password) return null;

        try {
          const data = await login(username, password);
          return {
            id: data.id,
            name: `${data.firstName} ${data.lastName}`,
            email: data.email,
            image: data.image ?? null,
            token: data.token,
          } as any;
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as any;
        token.user = {
          id: u.id,
          name: u.name ?? null,
          email: u.email ?? null,
          image: u.image ?? null,
        };
        token.token = u.token;
      }
      return token;
    },
    async session({ session, token }) {
      session.user = token.user as any;
      session.token = token.token as any;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

