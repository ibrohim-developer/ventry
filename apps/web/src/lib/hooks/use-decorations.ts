"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/stores/auth-store";
import {
  createDecoration,
  deleteDecoration,
  listDecorationsByLocation,
  updateDecoration,
  type DecorationInput,
} from "@/lib/api/decorations";

const KEY = ["decorations"] as const;

export function useDecorationsByLocation(locationId: string | number | null) {
  const token = useAuthStore((s) => s.jwt);
  return useQuery({
    queryKey: [...KEY, locationId],
    queryFn: () => listDecorationsByLocation(token, locationId),
    enabled: !!token && !!locationId,
  });
}

export function useCreateDecoration() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: DecorationInput) => {
      if (!token) throw new Error("Not authenticated");
      return createDecoration(token, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useUpdateDecoration() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      input,
    }: {
      documentId: string;
      input: Partial<DecorationInput>;
    }) => {
      if (!token) throw new Error("Not authenticated");
      return updateDecoration(token, documentId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useDeleteDecoration() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (documentId: string) => {
      if (!token) throw new Error("Not authenticated");
      return deleteDecoration(token, documentId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}
