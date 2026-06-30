"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { readSession } from "@/lib/session";
import type { BookingRequest } from "@/lib/types";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

export function AccountRequests() {
  const t = useTranslations();
  const [items, setItems] = useState<BookingRequest[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const s = readSession();
    if (!s) {
      window.location.href = "/auth/login";
      return;
    }
    fetch(`${STRAPI_URL}/api/booking-requests?filters[user][id][$eq]=${s.user.id}&populate=venue&sort=createdAt:desc`, {
      headers: { Authorization: `Bearer ${s.jwt}` },
    })
      .then(async (r) => {
        if (!r.ok) throw new Error(await r.text());
        return r.json();
      })
      .then((d) => setItems(d.data ?? []))
      .catch((e) => setError(e instanceof Error ? e.message : "error"));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!items) return <p className="text-neutral-500">{t("common.loading")}</p>;
  if (items.length === 0) return <p className="text-neutral-500">{t("account.empty")}</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">{t("account.title")}</h1>
      <ul className="space-y-3">
        {items.map((r) => (
          <li key={r.id} className="rounded-md border border-neutral-200 bg-white p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-medium">{r.venue?.title ?? "—"}</div>
                <div className="text-sm text-neutral-500">
                  {new Date(r.eventDate).toLocaleDateString("uz-UZ")} · {r.guestCount} {t("venue.people")}
                </div>
              </div>
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs">
                {t(`account.status.${r.status}`)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
