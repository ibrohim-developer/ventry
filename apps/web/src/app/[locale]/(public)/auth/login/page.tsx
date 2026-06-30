import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-semibold mb-6">{t("auth.login")}</h1>
      <LoginForm />
      <p className="mt-4 text-sm text-neutral-500">
        {t("auth.noAccount")}{" "}
        <Link href="/auth/register" className="text-brand-600 hover:underline">
          {t("auth.register")}
        </Link>
      </p>
    </div>
  );
}
