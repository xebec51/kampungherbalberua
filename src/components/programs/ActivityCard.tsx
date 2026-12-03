import type { Activity } from "@/types";
import { CalendarDays } from "lucide-react";
import { PublicCard, PublicCardBody } from "@/components/ui/PublicCard";
import { StatusBadge } from "@/components/ui/StatusBadge";

type ActivityCardProps = {
  headingLevel?: "h2" | "h3";
  activity: Activity;
};

export function ActivityCard({ activity, headingLevel = "h3" }: ActivityCardProps) {
  const Heading = headingLevel;
  return (
    <PublicCard>
      <div className="brand-pattern flex aspect-[16/10] items-end justify-between gap-4 bg-herbal-green p-5 text-white">
        <div>
          <p className="text-xs font-medium text-herbal-gold">
            Dokumentasi
          </p>
          <p className="mt-2 max-w-44 text-lg font-medium leading-tight">
            {activity.category}
          </p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/14 text-herbal-gold ring-1 ring-white/18">
          <CalendarDays aria-hidden="true" className="h-6 w-6" />
        </span>
      </div>
      <PublicCardBody>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <StatusBadge tone="green">{activity.category}</StatusBadge>
          <StatusBadge tone="brown">{activity.dateLabel}</StatusBadge>
        </div>
        <Heading className="mt-3 line-clamp-2 text-sm font-medium leading-tight text-herbal-ink sm:mt-4 sm:text-lg">
          {activity.title}
        </Heading>
        <p className="mt-2 line-clamp-3 flex-1 text-xs leading-5 text-herbal-muted sm:mt-3 sm:line-clamp-4 sm:text-sm sm:leading-6">
          {activity.description}
        </p>
      </PublicCardBody>
    </PublicCard>
  );
}
