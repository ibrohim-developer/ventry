"use client";

import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import Link from "next/link";

export type MapPoint = {
  id: number;
  slug: string;
  title: string;
  lat: number;
  lng: number;
};

const TASHKENT: [number, number] = [41.2995, 69.2401];

export function VenueMap({
  points,
  height = 400,
  center,
  zoom,
  className,
}: {
  points: MapPoint[];
  height?: number | string;
  center?: [number, number];
  zoom?: number;
  className?: string;
}) {
  const apiKey = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div
        style={{ height }}
        className="flex items-center justify-center rounded-md bg-neutral-100 text-sm text-neutral-500"
      >
        NEXT_PUBLIC_YANDEX_MAPS_API_KEY is not set
      </div>
    );
  }

  const mapCenter = center ?? (points[0] ? ([points[0].lat, points[0].lng] as [number, number]) : TASHKENT);

  return (
    <YMaps query={{ apikey: apiKey, lang: "ru_RU" }}>
      <div className={className ?? "overflow-hidden rounded-md border border-neutral-200"}>
        <Map
          defaultState={{ center: mapCenter, zoom: zoom ?? (points.length > 1 ? 11 : 14) }}
          width="100%"
          height={height}
          modules={["control.ZoomControl"]}
        >
          {points.map((p) => (
            <Placemark
              key={p.id}
              geometry={[p.lat, p.lng]}
              properties={{
                balloonContentHeader: p.title,
                balloonContentBody: `<a href="/venues/${p.slug}">Batafsil →</a>`,
              }}
              options={{ preset: "islands#greenDotIcon" }}
            />
          ))}
        </Map>
      </div>
      {/* Render hidden links so Next prefetches venue pages on map render */}
      <div className="sr-only">
        {points.map((p) => (
          <Link key={p.id} href={`/venues/${p.slug}`}>{p.title}</Link>
        ))}
      </div>
    </YMaps>
  );
}
