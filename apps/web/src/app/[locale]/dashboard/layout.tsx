import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/dashboard/Navbar";
import { ThemeProvider } from "@/components/dashboard/ThemeProvider";
import { QueryProvider } from "@/components/dashboard/QueryProvider";
import { TenantGate } from "@/components/dashboard/TenantGate";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ThemeProvider>
      <QueryProvider>
        <div className="flex min-h-screen w-full bg-background text-foreground">
          <Sidebar />
          <div className="flex flex-1 flex-col">
            <Navbar />
            <main className="flex-1 bg-[hsl(214_32%_99%)] p-4 md:p-6 dark:bg-background">
              <TenantGate>{children}</TenantGate>
            </main>
          </div>
        </div>
      </QueryProvider>
    </ThemeProvider>
  );
}
