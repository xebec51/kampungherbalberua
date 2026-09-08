import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  compact?: boolean;
  priority?: boolean;
  tone?: "default" | "hero" | "solid";
};

export function Logo({
  className,
  compact = false,
  priority = false,
  tone = "default",
}: LogoProps) {
  const lightText = tone === "hero" || tone === "solid";
  const src = lightText
    ? compact
      ? "/brand/logo/kampung-herbal-vertical-white.png"
      : "/brand/logo/kampung-herbal-wide-white.png"
    : compact
      ? "/brand/logo/kampung-herbal-vertical-main.png"
      : "/brand/logo/kampung-herbal-wide-main.png";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-11 min-w-0 shrink items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4",
        lightText ? "focus-visible:outline-white" : "focus-visible:outline-herbal-brown",
        className,
      )}
      aria-label="Kampung Herbal Berua"
    >
      <Image
        alt="Logo Kampung Herbal Harmony Berua"
        className={cn(
          "h-auto w-auto object-contain",
          compact
            ? "max-h-12 max-w-[4.75rem]"
            : "max-h-12 max-w-[10.75rem] min-[360px]:max-w-[12rem] sm:max-w-[13.5rem]",
        )}
        fetchPriority={priority ? "high" : undefined}
        height={compact ? 837 : 390}
        loading={priority ? "eager" : "lazy"}
        preload={priority}
        sizes={
          compact
            ? "5rem"
            : "(max-width: 359px) 10.75rem, (max-width: 639px) 12rem, 13.5rem"
        }
        src={src}
        width={compact ? 1280 : 1800}
      />
    </Link>
  );
}
