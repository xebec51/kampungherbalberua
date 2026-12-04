import Link from "next/link";
import type { HerbaCodePlantProfile } from "@/types";
import {
  PublicCard,
  PublicCardAction,
  PublicCardBody,
} from "@/components/ui/PublicCard";
import { SafeImage } from "@/components/ui/SafeImage";
import { StatusBadge } from "@/components/ui/StatusBadge";

type HerbaCodePlantCardProps = {
  headingLevel?: "h2" | "h3";
  plant: HerbaCodePlantProfile;
  priority?: boolean;
  className?: string;
};

export function HerbaCodePlantCard({ className,
  plant,
  priority = false, headingLevel = "h3" }: HerbaCodePlantCardProps) {
  const Heading = headingLevel;
  return (
    <PublicCard className={className}>
      <SafeImage
        alt={`Tanaman ${plant.localName}`}
        className="aspect-[16/10] !rounded-none !border-0 !shadow-none"
        fallbackLabel={`Tanaman ${plant.localName}`}
        fallbackVariant="plant"
        imageClassName="object-cover"
        media={plant.imageMedia}
        showAttribution
        priority={priority}
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, (max-width: 1279px) 30vw, 18rem"
        src={plant.image}
      />
      <PublicCardBody>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <StatusBadge tone="green">HerbaCode</StatusBadge>
          <StatusBadge tone="brown">
            {plant.zoneEntries.length} zona
          </StatusBadge>
        </div>
        <Heading className="mt-3 line-clamp-2 text-base font-medium leading-snug text-herbal-ink sm:mt-4 sm:text-lg">
          <Link
            className="transition-colors hover:text-herbal-green"
            href={`/tanaman/${plant.slug}`}
          >
            {plant.localName}
          </Link>
        </Heading>
        {plant.scientificName ? (
          <p className="mt-1 text-sm italic text-herbal-muted sm:text-sm">
            {plant.scientificName}
          </p>
        ) : null}
        <span className="flex-1" aria-hidden="true" />
        <PublicCardAction href={`/tanaman/${plant.slug}`}>
          Buka profil tanaman
        </PublicCardAction>
      </PublicCardBody>
    </PublicCard>
  );
}
