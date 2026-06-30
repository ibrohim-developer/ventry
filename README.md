# Ventry

Event venue search & booking platform for Central Asia / Uzbekistan.

Browse and book wedding halls (toʻyxona), restaurants & cafés, conference & coworking spaces, and outdoor / unique venues. MVP = browse + booking requests (no online payments).

## Stack

- **Web** (`apps/web`) — Next.js 15 (App Router, TypeScript), Tailwind, next-intl, Yandex Maps
- **CMS** (`apps/cms`) — Strapi v5 (TypeScript), SQLite in dev / PostgreSQL in prod

## Quick start

```bash
pnpm install

# copy env files (root .env.example covers both apps)
cp .env.example .env

# in two terminals:
pnpm dev:cms   # http://localhost:1337/admin
pnpm dev:web   # http://localhost:3000
```

First-run: open `http://localhost:1337/admin`, create the root admin user, then in **Settings → Users & Permissions plugin → Roles → Public** allow `find` and `findOne` on `Venue`, `City`, `Amenity`.

## Optional: Postgres + Mailhog via Docker

```bash
docker compose up -d
# then in .env switch DATABASE_CLIENT=postgres (uncomment block)
```

## Workspaces

```
ventry/
├─ apps/
│  ├─ web/      Next.js storefront
│  └─ cms/      Strapi admin + API
└─ docker-compose.yml
```
# ventry
