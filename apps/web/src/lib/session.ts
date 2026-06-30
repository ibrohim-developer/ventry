"use client";

const KEY = "ventry.session";

export type Session = {
  jwt: string;
  user: {
    id: number;
    username: string;
    email: string;
    role?: { name: string };
  };
};

export function readSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function writeSession(s: Session) {
  localStorage.setItem(KEY, JSON.stringify(s));
}

export function clearSession() {
  localStorage.removeItem(KEY);
}
