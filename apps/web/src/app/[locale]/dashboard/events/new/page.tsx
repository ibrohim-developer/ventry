import { setRequestLocale } from "next-intl/server";
import { NewEventWizard } from "@/components/dashboard/events/NewEventWizard";

export default async function NewEventPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <NewEventWizard />;
}
