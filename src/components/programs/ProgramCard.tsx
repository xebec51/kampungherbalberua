import type { Program } from "@/types";
import { PublicCard, PublicCardBody } from "@/components/ui/PublicCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProgramStatusLabel } from "@/lib/formatters";

type ProgramCardProps = {
  headingLevel?: "h2" | "h3";
  program: Program;
};

export function ProgramCard({ program, headingLevel: Heading = "h3" }: ProgramCardProps) {
  const hasProgress = program.progress !== null && program.progress !== undefined;
  return (
    <PublicCard>
      <PublicCardBody className="sm:p-6">
        <p className="text-sm text-herbal-muted">{program.category}</p>
        <Heading className="mt-3 text-lg font-medium leading-7 text-herbal-ink">{program.title}</Heading>
        <p className="mt-3 flex-1 text-sm leading-6 text-herbal-muted">{program.description}</p>
        <div className="mt-5 border-t border-herbal-green/15 pt-4">
          <StatusBadge>{getProgramStatusLabel(program.status)}</StatusBadge>
          <div className="mt-3 flex justify-between gap-4 text-sm text-herbal-muted">
            <span>Progres</span>
            <span className="tabular-nums">{hasProgress ? `${program.progress}%` : "Pendataan"}</span>
          </div>
          {hasProgress ? (
            <div aria-label={`Progres ${program.title}`} aria-valuemax={100} aria-valuemin={0} aria-valuenow={program.progress ?? undefined} className="mt-3 h-1 overflow-hidden rounded bg-herbal-soft" role="progressbar">
              <span aria-hidden="true" className="block h-full bg-herbal-green" style={{ width: `${program.progress}%` }} />
            </div>
          ) : null}
        </div>
      </PublicCardBody>
    </PublicCard>
  );
}
