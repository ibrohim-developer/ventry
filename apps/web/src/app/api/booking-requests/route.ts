import { NextResponse } from "next/server";
import { z } from "zod";
import { strapiFetch } from "@/lib/strapi";

const schema = z.object({
  venueDocumentId: z.string().min(1),
  venueTitle: z.string().optional(),
  eventDate: z.string().min(1),
  guestCount: z.coerce.number().int().min(1),
  eventType: z.string().optional(),
  contactName: z.string().min(2),
  contactPhone: z.string().min(7),
  contactEmail: z.string().email().optional().or(z.literal("")).optional(),
  message: z.string().optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation", details: parsed.error.flatten() }, { status: 400 });
  }

  const { venueDocumentId, eventDate, guestCount, eventType, contactName, contactPhone, contactEmail, message } = parsed.data;

  // If the visitor is authenticated, forward their JWT so Strapi links the
  // request to the user (the tenant-scope middleware stamps `user`). Anonymous
  // guests post without a token, as before.
  const auth = req.headers.get("authorization") ?? undefined;
  const token = auth?.toLowerCase().startsWith("bearer ")
    ? auth.slice(7).trim()
    : undefined;

  try {
    const created = await strapiFetch<{ data: { id: number; documentId: string } }>("/booking-requests", {
      method: "POST",
      token,
      body: {
        data: {
          venue: venueDocumentId,
          eventDate,
          guestCount,
          eventType,
          contactName,
          contactPhone,
          contactEmail: contactEmail || undefined,
          message,
          status: "new",
        },
      },
    });
    return NextResponse.json({ id: created.data.id, documentId: created.data.documentId });
  } catch (e) {
    return NextResponse.json(
      { error: "strapi", message: e instanceof Error ? e.message : "unknown" },
      { status: 502 },
    );
  }
}
