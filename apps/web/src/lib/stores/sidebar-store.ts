"use client";

import { create } from "zustand";

type SidebarState = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

export const useSidebarStore = create<SidebarState>((set, get) => ({
  open: true,
  setOpen: (open) => set({ open }),
  toggle: () => set({ open: !get().open }),
}));
