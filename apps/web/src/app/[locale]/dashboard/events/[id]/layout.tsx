import { setRequestLocale } from "next-intl/server";
import { EventDetailShell } from "@/components/dashboard/events/EventDetailShell";

export default async function EventDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id, locale } = await params;
  setRequestLocale(locale);
  return <EventDetailShell id={id}>{children}</EventDetailShell>;
}
