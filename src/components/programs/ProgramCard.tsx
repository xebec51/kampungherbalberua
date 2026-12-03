import type { Program } from "@/types";
import {
  Database,
  GraduationCap,
  type LucideIcon,
  MapPinned,
  Sprout,
} from "lucide-react";
import { PublicCard, PublicCardBody } from "@/components/ui/PublicCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProgramStatusLabel } from "@/lib/formatters";

type ProgramCardProps = {
  headingLevel?: "h2" | "h3";
  program: Program;
};

const programVisuals: Record<string, LucideIcon> = {
  "program-penataan-kebun-toga": Sprout,
  "program-workshop-ramuan-sehat": GraduationCap,
  "program-pendataan-herbacode": Database,
  "program-pemetaan-kampung-herbal": MapPinned,
};

export function ProgramCard({ program, headingLevel = "h3" }: ProgramCardProps) {
  const Heading = headingLevel;
  const progress = program.progress ?? 0;
  const hasProgress = program.progress !== null && program.progress !== undefined;
  const ProgramIcon = programVisuals[program.id] ?? Sprout;

  return (
    <PublicCard>
      <div className="brand-pattern flex aspect-[16/10] items-end justify-between gap-4 bg-herbal-deep p-5 text-white">
        <div>
          <p className="text-xs font-medium text-herbal-gold">
            Program Kampung
          </p>
          <p className="mt-2 max-w-40 text-lg font-medium leading-tight">
            {program.category}
          </p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/12 text-herbal-gold ring-1 ring-white/18">
          <ProgramIcon aria-hidden="true" className="h-6 w-6" />
        </span>
      </div>
      <PublicCardBody>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="green">{program.category}</StatusBadge>
          <StatusBadge tone="neutral">
            {getProgramStatusLabel(program.status)}
          </StatusBadge>
        </div>
        <Heading className="mt-4 line-clamp-2 text-lg font-medium leading-tight text-herbal-ink">
          {program.title}
        </Heading>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-herbal-muted">
          {program.description}
        </p>
        <div className="mt-4">
          <div className="flex items-center justify-between gap-3 text-xs font-medium text-herbal-muted">
            <span>Progres</span>
            <span>{hasProgress ? `${program.progress}%` : "Pendataan"}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-herbal-soft shadow-none">
            <span
              aria-hidden="true"
              className="block h-full rounded-full bg-herbal-green"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </PublicCardBody>
    </PublicCard>
  );
}
