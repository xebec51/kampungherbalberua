import type { Activity } from "@/types";
import { PublicCard, PublicCardBody } from "@/components/ui/PublicCard";
import { StatusBadge } from "@/components/ui/StatusBadge";

type ActivityCardProps = { activity: Activity; headingLevel?: "h2" | "h3" };

export function ActivityCard({ activity, headingLevel: Heading = "h3" }: ActivityCardProps) {
  return (
    <PublicCard>
      <PublicCardBody className="sm:p-6">
        <div className="flex flex-wrap justify-between gap-3">
          <StatusBadge>{activity.category}</StatusBadge>
          <span className="text-sm text-herbal-muted">{activity.dateLabel}</span>
        </div>
        <Heading className="mt-4 text-lg font-medium leading-7 text-herbal-ink">{activity.title}</Heading>
        <p className="mt-3 flex-1 text-sm leading-6 text-herbal-muted">{activity.description}</p>
      </PublicCardBody>
    </PublicCard>
  );
}
