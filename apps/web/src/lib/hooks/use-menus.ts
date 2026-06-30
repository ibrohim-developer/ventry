"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/stores/auth-store";
import {
  createMenu,
  deleteMenu,
  listMenusByLocation,
  updateMenu,
  type MenuInput,
} from "@/lib/api/menus";

const KEY = ["menus"] as const;

export function useMenusByLocation(locationId: string | number | null) {
  const token = useAuthStore((s) => s.jwt);
  return useQuery({
    queryKey: [...KEY, locationId],
    queryFn: () => listMenusByLocation(token, locationId),
    enabled: !!token && !!locationId,
  });
}

export function useCreateMenu() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: MenuInput) => {
      if (!token) throw new Error("Not authenticated");
      return createMenu(token, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useUpdateMenu() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      input,
    }: {
      documentId: string;
      input: Partial<MenuInput>;
    }) => {
      if (!token) throw new Error("Not authenticated");
      return updateMenu(token, documentId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useDeleteMenu() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (documentId: string) => {
      if (!token) throw new Error("Not authenticated");
      return deleteMenu(token, documentId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}
