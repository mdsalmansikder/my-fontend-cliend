"use client";

import * as React from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackText?: string;
}

export function SafeImage({
  src,
  alt,
  className,
  fallbackText,
}: SafeImageProps) {
  const [erroredSrc, setErroredSrc] = React.useState<string | null>(null);
  const hasError = Boolean(src && erroredSrc === src);

  if (!src || hasError) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-green-100 text-[#14532D] dark:from-[#13251B] dark:to-[#1B3326] dark:text-emerald-300",
          className
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-7 w-7 opacity-60" />
        {fallbackText && (
          <span className="mt-1.5 px-3 text-center text-xs font-medium opacity-75">
            {fallbackText}
          </span>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setErroredSrc(src)}
      className={cn("object-cover", className)}
      loading="lazy"
    />
  );
}
