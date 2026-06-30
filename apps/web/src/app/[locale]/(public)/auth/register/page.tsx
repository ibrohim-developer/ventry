import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-semibold mb-6">{t("auth.register")}</h1>
      <RegisterForm />
      <p className="mt-4 text-sm text-neutral-500">
        {t("auth.haveAccount")}{" "}
        <Link href="/auth/login" className="text-brand-600 hover:underline">
          {t("auth.login")}
        </Link>
      </p>
    </div>
  );
}
