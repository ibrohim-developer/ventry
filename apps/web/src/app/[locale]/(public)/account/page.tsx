import { setRequestLocale } from "next-intl/server";
import { AccountRequests } from "@/components/account/AccountRequests";

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <AccountRequests />
    </div>
  );
}
