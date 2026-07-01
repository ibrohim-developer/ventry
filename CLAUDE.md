# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Ventry — event venue search & booking platform for Uzbekistan / Central Asia. MVP scope is browse + booking requests (no online payments). pnpm workspace monorepo with two apps; `packages/*` is declared in the workspace but currently empty.

- `apps/web` — Next.js 15 (App Router, TS), Tailwind, next-intl, React Query, Zustand, Yandex Maps
- `apps/cms` — Strapi v5 (JS), SQLite in dev / PostgreSQL in prod, nodemailer email

## Commands

Run from the repo root unless noted. Node >= 20 (CMS requires 20–22).

```bash
pnpm install
cp .env.example .env          # root .env covers BOTH apps

pnpm dev:cms                  # Strapi admin+API → http://localhost:1337/admin
pnpm dev:web                  # Next.js storefront → http://localhost:3000
pnpm dev                      # both in parallel

pnpm build                    # build all workspaces
pnpm typecheck                # web only (tsc --noEmit); CMS has no typecheck

pnpm --filter web lint        # next lint (only the web app has lint)
pnpm --filter cms run seed    # boot Strapi + idempotently upsert demo data
```

There are **no test suites** in this repo — do not assume a test runner exists.

### First-run / data setup (required, easy to miss)
1. At `http://localhost:1337/admin`, create the root admin user.
2. In **Settings → Users & Permissions → Roles → Public**, enable `find` + `findOne` on **Venue, City, Amenity**. The public storefront returns empty lists until this is done. (The `authenticated` role's permissions are granted automatically on boot — see CMS bootstrap below.)
3. Optionally `docker compose up -d` for Postgres (5432) + Mailhog (SMTP 1025, UI 8025), then set `DATABASE_CLIENT=postgres` in `.env`.

## Architecture

### Two parallel domains — do not conflate them
The data model has **two separate venue concepts** that look similar but are unrelated:

- **Storefront** (public, anonymous): `Venue` ←→ `City`, `Amenity`, `BookingRequest`. This is the customer-facing browse/book flow under `app/[locale]/(public)/`.
- **Dashboard** (authenticated): `Location` ←→ `Event`, `Menu`, `TechItem`. This is the venue-owner/operator management UI under `app/[locale]/dashboard/`. `Location` is a *different* content type from `Venue`.

When adding features, figure out which domain you're in first. They don't share models.

### Web data layer — two distinct fetch patterns
All Strapi calls go through `apps/web/src/lib/strapi.ts` (`strapiFetch`), which prefixes `/api`, attaches a Bearer token when given, and surfaces non-2xx as thrown `Error`s.

- **Public storefront data** is fetched **server-side** with ISR: `lib/venues.ts` passes `next: { revalidate, tags }` (e.g. `["venues"]`). Filtering/pagination is done by building Strapi v5 query params (`filters[...]`, `populate[...]`, `pagination[...]`) as a flat string map.
- **Dashboard data** is fetched **client-side** via React Query hooks (`lib/hooks/use-*.ts`) wrapping `lib/api/*.ts`, with `cache: "no-store"` and the JWT pulled from the auth store. Queries are gated on `enabled: !!token`. Mutations invalidate by query key.

`lib/dashboard-data.ts` is **hardcoded mock data** still used by the `customers` and `location` dashboard pages — not real API data.

### Strapi v5 `documentId`
Entities are addressed by `documentId` (a string), **not** the numeric `id`, in API URLs and relation references. See `StrapiEntity<T>` in `strapi.ts` and how `lib/api/events.ts` uses `/events/${documentId}`. Use `documentId` for routing and updates.

### Auth (client-side only, no server session)
There is no server-side auth/middleware gating. The JWT lives in the browser:
- `lib/stores/auth-store.ts` — Zustand `persist` store (`localStorage` key `ventry.auth`); **this is the source of truth** read by the data hooks.
- `lib/session.ts` — a separate `localStorage` helper (key `ventry.session`). Be aware both exist; prefer the auth store for new code.

The booking-request POST (`app/api/booking-requests/route.ts`) is the one server route — it validates with Zod and forwards to Strapi anonymously.

### i18n
next-intl, locales `["uz", "ru", "en"]`, default `uz`, `localePrefix: "as-needed"` (so default-locale URLs have **no** prefix). Messages in `apps/web/messages/{uz,ru,en}.json`. All pages live under `app/[locale]/`; `middleware.ts` handles locale routing for everything except `/api`, `/_next`, and static files. `Venue` content is also localized in Strapi (i18n plugin).

### UI conventions
shadcn-style primitives in `components/ui/` (Radix + `class-variance-authority`); compose classes with `cn()` from `lib/utils.ts` (`clsx` + `tailwind-merge`). Icons from `lucide-react`. Path alias `@/*` → `apps/web/src/*`.

**Forms** — every form uses **`react-hook-form` + `zod`** (via `@hookform/resolvers/zod`). Build the schema with a factory that takes localized error messages (so `zod` messages come from next-intl), like `buildEventSchema` in `components/dashboard/events/wizard-state.ts`; resolve with `zodResolver`; use `useFieldArray` for dynamic lists. Do **not** hand-roll `useState`-per-field forms. Reference implementations: the event wizard (`NewEventWizard.tsx`) and `components/dashboard/catalog/OptionFormDialog.tsx`.

**Currency** — the only currency is the Uzbek soʻm. **Never** display `$`/USD (or any other currency). Always format money through `money(amount, locale)` from `lib/currency.ts`, which appends the localized label (`so'm` in uz, `som` in ru/en). Amounts are stored as plain so'm numbers.

## CMS specifics (Strapi v5)

- **Permissions bootstrap** — `apps/cms/src/index.js` runs on boot: grants the built-in `authenticated` role CRUD on the tenant-owned types (`venue` create/read/update, plus `event`/`location`/`menu`/`tech-item`/`decoration`/`booking-request` and `upload`). There is **no separate `owner` role** — every registered user (owner or customer) is `authenticated`; per-record ownership is enforced by the tenant-scope middleware and the venue lifecycle, not by role. (Public Venue/City/Amenity read perms are still manual — see setup above.)
- **Lifecycles carry business logic** (mostly — the `venue` controller additionally forces `status=published` on anonymous reads; other controllers are plain core factories):
  - `venue/.../lifecycles.js` — auto-assigns `owner` from the acting user; forces `status` to `pending_review` whenever an authenticated end-user creates/updates (they can't self-publish). The `status` workflow is `draft → pending_review → published / rejected`. Anonymous storefront reads only ever see `published` venues (enforced in `venue/controllers/venue.js`); authenticated reads are ownership-scoped by `tenant-scope.js`.
  - `booking-request/.../lifecycles.js` — `afterCreate` emails the venue owner and (if provided) the customer; `beforeCreate` defaults `status` to `new`.
- **Database** switches on `DATABASE_CLIENT` (`config/database.js`): SQLite at `apps/cms/.tmp/data.db` by default, Postgres in prod.
- **Email** uses the nodemailer provider → Mailhog in dev (`config/plugins.js`). Custom register fields `fullName`, `phone`, `ownerIntent` are allow-listed there.
- Generated TS types for content live in `apps/cms/types/generated/`.

## Environment

A single root `.env` (see `.env.example`) feeds both apps. Web needs `NEXT_PUBLIC_STRAPI_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_YANDEX_MAPS_API_KEY`. CMS needs the Strapi secrets, DB vars, and SMTP/`WEB_URL` (used in booking-request emails).
