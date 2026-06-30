"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { readSession } from "@/lib/session";
import type { Venue } from "@/lib/types";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

export function OwnerDashboard() {
  const t = useTranslations();
  const [venues, setVenues] = useState<Venue[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const s = readSession();
    if (!s) {
      window.location.href = "/auth/login";
      return;
    }
    fetch(`${STRAPI_URL}/api/venues?filters[owner][id][$eq]=${s.user.id}&populate=coverPhoto&sort=updatedAt:desc`, {
      headers: { Authorization: `Bearer ${s.jwt}` },
    })
      .then(async (r) => {
        if (!r.ok) throw new Error(await r.text());
        return r.json();
      })
      .then((d) => setVenues(d.data ?? []))
      .catch((e) => setError(e instanceof Error ? e.message : "error"));
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">{t("owner.dashboard")}</h1>
        <Link
          href="/owner/venues/new"
          className="rounded-md bg-brand-600 px-4 py-2 text-white text-sm hover:bg-brand-700"
        >
          {t("owner.addVenue")}
        </Link>
      </div>

      <h2 className="text-lg font-medium mb-3">{t("owner.myVenues")}</h2>
      {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
      {!venues ? (
        <p className="text-neutral-500">{t("common.loading")}</p>
      ) : venues.length === 0 ? (
        <p className="text-neutral-500">—</p>
      ) : (
        <ul className="space-y-2">
          {venues.map((v) => (
            <li key={v.id} className="flex items-center justify-between rounded-md border border-neutral-200 bg-white p-3">
              <div>
                <div className="font-medium">{v.title}</div>
                <div className="text-sm text-neutral-500">{v.location?.city}</div>
              </div>
              <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs">
                {t(`owner.status.${v.status}`)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
