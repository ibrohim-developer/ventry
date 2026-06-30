"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/stores/auth-store";
import {
  createTechItem,
  deleteTechItem,
  listTechItemsByLocation,
  updateTechItem,
  type TechItemInput,
} from "@/lib/api/tech-items";

const KEY = ["tech-items"] as const;

export function useTechItemsByLocation(locationId: string | number | null) {
  const token = useAuthStore((s) => s.jwt);
  return useQuery({
    queryKey: [...KEY, locationId],
    queryFn: () => listTechItemsByLocation(token, locationId),
    enabled: !!token && !!locationId,
  });
}

export function useCreateTechItem() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: TechItemInput) => {
      if (!token) throw new Error("Not authenticated");
      return createTechItem(token, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useUpdateTechItem() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      input,
    }: {
      documentId: string;
      input: Partial<TechItemInput>;
    }) => {
      if (!token) throw new Error("Not authenticated");
      return updateTechItem(token, documentId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useDeleteTechItem() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (documentId: string) => {
      if (!token) throw new Error("Not authenticated");
      return deleteTechItem(token, documentId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}
