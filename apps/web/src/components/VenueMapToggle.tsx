"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

export function VenueMapToggle({ showMap }: { showMap: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const toggle = () => {
    const sp = new URLSearchParams(params.toString());
    if (showMap) sp.delete("map");
    else sp.set("map", "1");
    router.replace(`${pathname}?${sp.toString()}`);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-50"
    >
      {showMap ? t("search.hideMap") : t("search.showMap")}
    </button>
  );
}
