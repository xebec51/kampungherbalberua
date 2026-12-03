import Link from "next/link";
import type { HealthCondition } from "@/types";
import { HealthConditionIcon } from "@/components/health-conditions/HealthConditionIcon";
import { PublicCard, PublicCardBody } from "@/components/ui/PublicCard";

type HealthConditionCardProps = {
  headingLevel?: "h2" | "h3";
  healthCondition: HealthCondition;
};

export function HealthConditionCard({ healthCondition, headingLevel = "h3" }: HealthConditionCardProps) {
  const Heading = headingLevel;
  return (
    <Link
      aria-label={healthCondition.name}
      className="block h-full rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-brown"
      href={`/penyakit/${healthCondition.slug}`}
    >
      <PublicCard className="transition-colors duration-[160ms] hover:border-herbal-green/25 hover:shadow-none">
        <PublicCardBody>
          <HealthConditionIcon className="mb-4 h-4.5 w-4.5 text-herbal-muted" slug={healthCondition.slug} />
          <Heading className="text-base font-medium leading-7 text-herbal-ink transition-colors group-hover/card:text-herbal-green sm:text-lg">
            {healthCondition.name}
          </Heading>
          <p className="mt-3 flex-1 text-sm leading-6 text-herbal-muted">
            {healthCondition.shortDescription}
          </p>
          <p className="mt-auto pt-4 text-sm text-herbal-muted">
            {healthCondition.linkedPlants.length} tanaman terkait
          </p>
        </PublicCardBody>
      </PublicCard>
    </Link>
  );
}
