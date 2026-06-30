"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  role?: { name: string };
};

type AuthState = {
  jwt: string | null;
  user: AuthUser | null;
  setAuth: (data: { jwt: string; user: AuthUser }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      jwt: null,
      user: null,
      setAuth: ({ jwt, user }) => set({ jwt, user }),
      logout: () => set({ jwt: null, user: null }),
    }),
    {
      name: "ventry.auth",
    },
  ),
);
