"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { cn } from "@/lib/utils";

type ImageWithFallbackProps = {
  alt: string;
  children?: ReactNode;
  className?: string;
  fallbackLabel: string;
  fallbackVariant: "plant" | "recipe" | "product" | "activity" | "map";
  imageClassName?: string;
  priority: boolean;
  quality: number;
  sizes: string;
  src: string;
};

/** The browser-only boundary handles loading failure; media metadata stays on the server. */
export function ImageWithFallback({
  alt, children, className, fallbackLabel, fallbackVariant, imageClassName,
  priority, quality, sizes, src,
}: ImageWithFallbackProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (failedSource === src) {
    return <ImagePlaceholder className={className} label={fallbackLabel} variant={fallbackVariant} />;
  }

  const unoptimized = src.startsWith("data:") || /\.svg(?:\?|$)/.test(src)
    || /supabase\.co\/storage\/v1\/object\/public\//.test(src);

  return (
    <div className={cn("public-card-media relative isolate aspect-[4/3] w-full overflow-hidden rounded-lg border border-herbal-green/15 bg-herbal-mist", className)}>
      <Image
        alt={alt}
        className={cn("object-cover", imageClassName)}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        fill
        loading={priority ? "eager" : "lazy"}
        onError={() => setFailedSource(src)}
        preload={priority}
        quality={quality}
        sizes={sizes}
        src={src}
        unoptimized={unoptimized}
      />
      {children}
    </div>
  );
}
