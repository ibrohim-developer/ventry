"use client";

import { type ReactNode, useState } from "react";
import { useTranslations } from "next-intl";
import { Map as MapIcon } from "lucide-react";
import { VenueMap, type MapPoint } from "@/components/VenueMap";
import { cn } from "@/lib/utils";

/**
 * Espace results screen: a scrollable venue list beside a sticky map, with a
 * toggle that hides the map and reflows the list to a wider grid. The list
 * tiles are rendered on the server and passed in as children.
 */
export function VenuesSplit({
  count,
  points,
  children,
}: {
  count: number;
  points: MapPoint[];
  children: ReactNode;
}) {
  const t = useTranslations("sf.results");
  const [showMap, setShowMap] = useState(points.length > 0);

  const canMap = points.length > 0;

  return (
    <div className="mx-auto max-w-[1600px]">
      <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6 md:px-12">
        <div className="text-sm font-semibold text-espace-mute">
          {t("count", { count })}
        </div>
        {canMap && (
          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className="flex h-10 items-center gap-2.5 rounded-full border border-espace-line-3 bg-white px-4 text-sm font-semibold text-espace-ink shadow-[0_1px_2px_rgba(26,26,26,0.06)] transition hover:bg-espace-cream"
          >
            <MapIcon className="h-4 w-4" />
            {showMap ? t("hideMap") : t("showMap")}
          </button>
        )}
      </div>

      <div className={cn(showMap && canMap ? "lg:flex" : "block")}>
        <div
          className={cn(
            "px-6 pb-16 md:px-12",
            showMap && canMap
              ? "lg:max-h-[calc(100vh-136px)] lg:w-[58%] lg:overflow-y-auto xl:w-[62%]"
              : "mx-auto max-w-[1240px]",
          )}
        >
          <div
            className={cn(
              "grid gap-x-[22px] gap-y-8",
              showMap && canMap
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            )}
          >
            {children}
          </div>
        </div>

        {showMap && canMap && (
          <div className="sticky top-20 hidden h-[calc(100vh-80px)] flex-1 lg:block">
            <VenueMap
              points={points}
              height="100%"
              className="h-full w-full overflow-hidden border-l border-espace-line-2"
            />
          </div>
        )}
      </div>
    </div>
  );
}
