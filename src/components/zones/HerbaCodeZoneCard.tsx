import Link from "next/link";
import type { HerbaCodeZoneSummary } from "@/types";
import { PublicCard, PublicCardAction, PublicCardBody } from "@/components/ui/PublicCard";
import { ZoneIcon } from "@/components/zones/ZoneIcon";

type HerbaCodeZoneCardProps = {
  headingLevel?: "h2" | "h3"; zone: HerbaCodeZoneSummary };

export function HerbaCodeZoneCard({ zone, headingLevel = "h3" }: HerbaCodeZoneCardProps) {
  const Heading = headingLevel;
  return (
    <PublicCard>
      <PublicCardBody className="sm:p-6">
        <div className="flex items-center justify-between gap-3 text-sm text-herbal-muted">
          <span>HerbaCode · {zone.plantCount} tanaman</span>
          <ZoneIcon className="h-4.5 w-4.5 shrink-0" zoneSlug={zone.slug} />
        </div>
        <Heading className="mt-4 text-lg font-medium leading-7 text-herbal-ink">
          <Link className="hover:text-herbal-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green" href={`/zona-kesehatan/${zone.slug}`}>{zone.title}</Link>
        </Heading>
        {zone.streetNames.length > 0 ? <p className="mt-2 text-sm text-herbal-green">{zone.streetNames.join(", ")}</p> : null}
        <p className="mt-3 flex-1 text-sm leading-6 text-herbal-muted" data-zone-description>{zone.shortDescription}</p>
        <PublicCardAction href={`/zona-kesehatan/${zone.slug}`}>Lihat detail zona</PublicCardAction>
      </PublicCardBody>
    </PublicCard>
  );
}
