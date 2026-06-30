import { setRequestLocale } from "next-intl/server";
import { OwnerDashboard } from "@/components/owner/OwnerDashboard";

export default async function OwnerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <OwnerDashboard />
    </div>
  );
}
