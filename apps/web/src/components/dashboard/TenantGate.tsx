"use client";

import { useEffect, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/stores/auth-store";
import { useLocations } from "@/lib/hooks/use-locations";
import { useRouter } from "@/i18n/navigation";
import { LocationOnboardingForm } from "./LocationOnboardingForm";

function FullScreenSpinner() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
    </div>
  );
}

/**
 * Gates the dashboard on (1) being authenticated and (2) having provisioned the
 * tenant's single Location. Auth state is rehydrated from localStorage on the
 * client, so we wait for hydration before redirecting.
 */
export function TenantGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const jwt = useAuthStore((s) => s.jwt);
  const hasHydrated = useAuthStore.persist?.hasHydrated() ?? true;

  const locationsQuery = useLocations();

  useEffect(() => {
    if (hasHydrated && !jwt) router.replace("/auth/login");
  }, [hasHydrated, jwt, router]);

  if (!hasHydrated) return <FullScreenSpinner />;
  if (!jwt) return <FullScreenSpinner />;

  if (locationsQuery.isLoading) return <FullScreenSpinner />;

  // Don't block the dashboard on a transient fetch error — let pages render
  // and surface their own error states.
  if (!locationsQuery.isError && locationsQuery.data?.data.length === 0) {
    return <LocationOnboardingForm />;
  }

  return <>{children}</>;
}
