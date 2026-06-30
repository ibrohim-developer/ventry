import { setRequestLocale } from "next-intl/server";
import { EventWizard } from "@/components/event-wizard/EventWizard";

export default async function BookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <EventWizard />;
}
