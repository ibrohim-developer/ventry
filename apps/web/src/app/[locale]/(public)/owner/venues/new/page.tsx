import { setRequestLocale } from "next-intl/server";
import { NewVenueForm } from "@/components/owner/NewVenueForm";

export default async function NewVenuePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <NewVenueForm />
    </div>
  );
}
