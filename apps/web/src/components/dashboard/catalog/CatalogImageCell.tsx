"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X, type LucideIcon } from "lucide-react";

type Props = {
  /** Small image shown in the table cell. */
  thumbUrl: string | null;
  /** Full-size image shown in the lightbox; falls back to `thumbUrl`. */
  fullUrl?: string | null;
  fallbackIcon: LucideIcon;
  alt?: string;
};

/**
 * Table image thumbnail that opens a larger preview (lightbox) on click.
 * Click is stopped from bubbling so it doesn't trigger row-level handlers
 * (e.g. the expandable menu rows).
 */
export function CatalogImageCell({
  thumbUrl,
  fullUrl,
  fallbackIcon: Icon,
  alt = "",
}: Props) {
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!thumbUrl) {
    return (
      <div className="flex h-12 w-16 items-center justify-center overflow-hidden rounded-md bg-muted/40">
        <Icon className="h-5 w-5 text-muted-foreground/40" />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className="block h-12 w-16 overflow-hidden rounded-md bg-muted/40 ring-offset-background transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumbUrl} alt={alt} className="h-full w-full object-cover" />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setOpen(false)}
          >
            <div className="absolute inset-0 bg-black/80" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fullUrl ?? thumbUrl}
              alt={alt}
              className="relative z-10 max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-20 rounded-md bg-background/80 p-2 text-foreground shadow hover:bg-background"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
