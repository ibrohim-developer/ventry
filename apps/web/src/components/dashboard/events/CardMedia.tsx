"use client";

import type { LucideIcon } from "lucide-react";
import type { StrapiImage } from "@/lib/api/menus";
import { strapiMediaUrl } from "@/lib/strapi";
import { cn } from "@/lib/utils";

type Props = {
  image?: StrapiImage | null;
  fallbackIcon: LucideIcon;
  alt?: string;
  className?: string;
};

export function CardMedia({
  image,
  fallbackIcon: Icon,
  alt = "",
  className,
}: Props) {
  const url = image
    ? strapiMediaUrl(image.formats?.small?.url ?? image.url)
    : null;

  if (url) {
    return (
      <img
        src={url}
        alt={alt}
        className={cn(
          "aspect-video w-full rounded-t-md object-cover",
          className,
        )}
      />
    );
  }
  return (
    <div
      className={cn(
        "flex aspect-video w-full items-center justify-center rounded-t-md bg-muted/40",
        className,
      )}
    >
      <Icon className="h-8 w-8 text-muted-foreground/40" />
    </div>
  );
}
