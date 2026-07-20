"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ventry.favorites";

function readFavorites(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function writeFavorites(set: Set<string>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

/**
 * Heart toggle on venue tiles. Purely client-side — favourites live in
 * localStorage (there is no server-side wishlist model yet). The button stops
 * click propagation so tapping the heart never navigates into the tile's link.
 */
export function FavoriteButton({
  slug,
  size = 38,
  className,
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(readFavorites().has(slug));
  }, [slug]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = readFavorites();
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    writeFavorites(next);
    setFav(next.has(slug));
  };

  const icon = Math.round(size * 0.45);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={fav}
      aria-label="Favorite"
      className={cn(
        "absolute flex items-center justify-center rounded-full border-none bg-white/95 shadow-sm transition hover:bg-white",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 24 24"
        fill={fav ? "#C4915E" : "none"}
        stroke={fav ? "#C4915E" : "#1A1A1A"}
        strokeWidth="1.9"
      >
        <path d="M12 21s-7.5-4.8-10-9.2C.4 8.5 2 5 5.4 5c2 0 3.3 1.2 4.1 2.4l.5.8.5-.8C11.3 6.2 12.6 5 14.6 5 18 5 19.6 8.5 18 11.8 15.5 16.2 8 21 8 21" />
      </svg>
    </button>
  );
}
