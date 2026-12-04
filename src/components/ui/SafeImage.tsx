import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { PublicMediaAsset } from "@/types";

type SafeImageProps = {
  src?: string | null;
  media?: PublicMediaAsset | null;
  alt: string;
  fallbackLabel: string;
  fallbackVariant?: "plant" | "recipe" | "product" | "activity" | "map";
  className?: string;
  imageClassName?: string;
  illustrationLabel?: string;
  labelIllustration?: boolean;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  showAttribution?: boolean;
  attributionDisplay?: "full" | "disclosure";
};

function externalHttpUrl(value: string | null | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

function isLocalPlaceholder(src: string) {
  return src.startsWith("/images/placeholders/");
}

export function SafeImage({
  src, media, alt, fallbackLabel, fallbackVariant = "plant", className,
  imageClassName, illustrationLabel = "Visual referensi", labelIllustration = false,
  priority = false, quality = 72, sizes = "100vw", showAttribution = false,
  attributionDisplay = "disclosure",
}: SafeImageProps) {
  const resolvedSrc = media?.publicUrl ?? src;
  const attribution = media?.attributionText ?? media?.creatorName ?? null;
  const sourceUrl = externalHttpUrl(media?.sourcePageUrl);
  const licenseUrl = externalHttpUrl(media?.licenseUrl);
  const missingImage = !resolvedSrc || isLocalPlaceholder(resolvedSrc);
  const credits = (
    <>
      {attribution ? <span className="block">{attribution}</span> : null}
      {sourceUrl || licenseUrl ? (
        <span className="flex flex-wrap gap-x-4 gap-y-0">
          {sourceUrl ? <a className="inline-flex min-h-11 items-center text-herbal-green underline underline-offset-4" href={sourceUrl} rel="noopener noreferrer" target="_blank">Sumber gambar</a> : null}
          {licenseUrl ? <a className="inline-flex min-h-11 items-center text-herbal-green underline underline-offset-4" href={licenseUrl} rel="noopener noreferrer" target="_blank">{media?.licenseCode ?? "Lisensi gambar"}</a> : null}
        </span>
      ) : null}
      {media?.changesMade ? <span className="block">Perubahan: {media.changesMade}</span> : null}
    </>
  );

  return (
    <figure className="min-w-0">
      {missingImage ? <ImagePlaceholder className={className} label={fallbackLabel} variant={fallbackVariant} /> : (
        <ImageWithFallback
          alt={media?.altText ?? alt}
          className={className}
          fallbackLabel={fallbackLabel}
          fallbackVariant={fallbackVariant}
          imageClassName={imageClassName}
          priority={priority}
          quality={quality}
          sizes={sizes}
          src={resolvedSrc}
        >
          {labelIllustration ? (
            <span className="absolute left-3 top-3 z-10 rounded bg-white px-3 py-1 text-sm font-medium text-herbal-ink" data-illustration-label>
              {illustrationLabel}
            </span>
          ) : null}
        </ImageWithFallback>
      )}
      {showAttribution && (attribution || sourceUrl || licenseUrl) ? (
        <figcaption className="mt-3 text-sm leading-6 break-words text-herbal-muted [overflow-wrap:anywhere]">
          {attributionDisplay === "disclosure" ? (
            <details>
              <summary className="min-h-11 cursor-pointer py-2 text-herbal-green underline underline-offset-4">
                Kredit gambar{media?.licenseCode ? ` · ${media.licenseCode}` : ""}
              </summary>
              <span className="block pb-3">{credits}</span>
            </details>
          ) : credits}
        </figcaption>
      ) : null}
    </figure>
  );
}
