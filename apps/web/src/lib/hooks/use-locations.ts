"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/stores/auth-store";
import {
  createLocation,
  deleteLocation,
  listLocations,
  updateLocation,
  type LocationInput,
} from "@/lib/api/locations";

const KEY = ["locations"] as const;

export function useLocations() {
  const token = useAuthStore((s) => s.jwt);
  return useQuery({
    queryKey: KEY,
    queryFn: () => listLocations(token),
    enabled: !!token,
  });
}

export function useCreateLocation() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: LocationInput) => {
      if (!token) throw new Error("Not authenticated");
      return createLocation(token, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useUpdateLocation() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      input,
    }: {
      documentId: string;
      input: Partial<LocationInput>;
    }) => {
      if (!token) throw new Error("Not authenticated");
      return updateLocation(token, documentId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useDeleteLocation() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (documentId: string) => {
      if (!token) throw new Error("Not authenticated");
      return deleteLocation(token, documentId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}
