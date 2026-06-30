"use client";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

export type UploadedFile = {
  id: number;
  url: string;
  formats?: Record<string, { url: string }>;
};

/**
 * Uploads a single file to Strapi's media library and returns the created
 * file. `strapiFetch` can't be reused here because it forces a JSON
 * Content-Type — multipart needs the browser to set its own boundary.
 */
export async function uploadFile(
  token: string | null,
  file: File,
): Promise<UploadedFile> {
  const form = new FormData();
  form.append("files", file);

  const res = await fetch(new URL("/api/upload", STRAPI_URL), {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Upload ${res.status} ${res.statusText}: ${detail}`);
  }

  const json = (await res.json()) as UploadedFile[];
  return json[0];
}
