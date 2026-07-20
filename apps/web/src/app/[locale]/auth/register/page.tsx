import { setRequestLocale } from "next-intl/server";
import { AuthShell } from "@/components/storefront/auth/AuthShell";

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AuthShell mode="register" />;
}
