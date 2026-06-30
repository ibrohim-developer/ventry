const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

export type StrapiList<T> = {
  data: T[];
  meta: {
    pagination: { page: number; pageSize: number; pageCount: number; total: number };
  };
};

export type StrapiEntity<T> = { id: number; documentId: string } & T;

type FetchOptions = {
  query?: Record<string, string | number | undefined>;
  token?: string;
  next?: { revalidate?: number; tags?: string[] };
  cache?: RequestCache;
  method?: string;
  body?: unknown;
};

export async function strapiFetch<T>(path: string, opts: FetchOptions = {}): Promise<T> {
  const url = new URL(path.startsWith("/") ? `/api${path}` : `/api/${path}`, STRAPI_URL);
  if (opts.query) {
    for (const [k, v] of Object.entries(opts.query)) {
      if (v !== undefined) url.searchParams.set(k, String(v));
    }
  }

  const res = await fetch(url, {
    method: opts.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    next: opts.next,
    cache: opts.cache,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Strapi ${res.status} ${res.statusText}: ${detail}`);
  }
  // Strapi v5 returns 204 No Content (empty body) for DELETE — `res.json()`
  // would throw on the empty body, so guard against it.
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export function strapiMediaUrl(url: string | undefined | null): string | null {
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}
