"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/lib/stores/auth-store";
import {
  createEvent,
  deleteEvent,
  getEvent,
  listEvents,
  updateEvent,
  type EventInput,
} from "@/lib/api/events";

const KEY = ["events"] as const;

export function useEvents() {
  const token = useAuthStore((s) => s.jwt);
  return useQuery({
    queryKey: KEY,
    queryFn: () => listEvents(token),
    enabled: !!token,
  });
}

export function useEvent(documentId: string) {
  const token = useAuthStore((s) => s.jwt);
  return useQuery({
    queryKey: ["events", documentId],
    queryFn: () => getEvent(token, documentId),
    enabled: !!token && !!documentId,
  });
}

export function useCreateEvent() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: EventInput) => {
      if (!token) throw new Error("Not authenticated");
      return createEvent(token, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useUpdateEvent() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      documentId,
      input,
    }: {
      documentId: string;
      input: Partial<EventInput>;
    }) => {
      if (!token) throw new Error("Not authenticated");
      return updateEvent(token, documentId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useDeleteEvent() {
  const token = useAuthStore((s) => s.jwt);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (documentId: string) => {
      if (!token) throw new Error("Not authenticated");
      return deleteEvent(token, documentId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}
