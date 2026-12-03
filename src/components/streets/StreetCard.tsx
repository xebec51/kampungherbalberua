import Image from "next/image";
import Link from "next/link";
import { HoverCard } from "@/components/motion/HoverCard";
import type { PublicStreet } from "@/lib/data/streets";
import { cn } from "@/lib/utils";

type StreetCardProps = {
  headingLevel?: "h2" | "h3";
  compact?: boolean;
  priority?: boolean;
  street: PublicStreet;
  layout?: "row" | "stacked";
};

export function StreetCard({ compact = false,
  priority = false,
  street,
  layout = "stacked", headingLevel = "h3" }: StreetCardProps) {
  const Heading = headingLevel;
  return (
    <HoverCard as="div" className="h-full">
      <Link
        aria-label={`Buka detail ${street.streetName}`}
        className={cn(
          "group public-card relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-herbal-green/15 bg-white transition-colors hover:border-herbal-green/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green",
          compact && "min-h-32",
          layout === "row" && street.imagePath && "sm:grid sm:grid-cols-[0.9fr_1.1fr]",
        )}
        href={`/jalan/${street.slug}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-1 bg-herbal-green/15"
        />
        {street.imagePath ? (
          <div className={cn(compact ? "relative aspect-[16/9]" : "relative aspect-[4/3]", layout === "row" && "sm:aspect-auto sm:min-h-48")}>
            <Image
              alt={street.imageAlt}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              fill
              priority={priority}
              sizes={
                compact
                  ? "(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 18rem"
                  : "(max-width: 639px) 46vw, (max-width: 1023px) 30vw, (max-width: 1279px) 23vw, 230px"
              }
              src={street.imagePath}
            />
          </div>
        ) : null}
        <div className={compact ? "flex flex-1 flex-col p-3 sm:p-4" : "flex flex-1 flex-col p-4 sm:p-5"}>
          <p className="text-sm font-medium text-herbal-brown sm:text-sm">
            Jalan tematik
          </p>
          <Heading
            className={
              compact
                ? "mt-2 line-clamp-2 text-base font-medium leading-snug text-herbal-ink sm:text-base"
                : "mt-2 line-clamp-2 text-base font-medium leading-snug text-herbal-ink sm:mt-3 sm:text-lg"
            }
          >
            {street.streetName}
          </Heading>
          {street.description && !compact ? (
            <p className="mt-2 line-clamp-2 text-sm leading-5 text-herbal-muted sm:mt-3 sm:line-clamp-none sm:text-sm sm:leading-6">
              {street.description}
            </p>
          ) : null}
          <p className="mt-auto pt-2 text-sm font-medium text-herbal-green sm:pt-3 sm:text-sm">
            {street.plantCount} entri tanaman
          </p>
        </div>
      </Link>
    </HoverCard>
  );
}
