import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type HomeCardRailProps = {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  desktopColumns?: 2 | 4;
  layout?: "rail" | "grid";
};

export function HomeCardRail({
  ariaLabel,
  children,
  className,
  itemClassName,
  desktopColumns = 4,
  layout = "rail",
}: HomeCardRailProps) {
  const items = Children.toArray(children);

  return (
    <div className={cn("relative", className)}>
      {layout === "rail" ? <div className="mb-3 flex items-center gap-2 text-sm font-medium text-herbal-muted lg:hidden">
        <span className="h-px flex-1 bg-herbal-green/15" />
        <span>Geser untuk melihat pilihan lain</span>
      </div> : null}
      <div
        aria-label={ariaLabel}
        className={cn(
          layout === "grid" ? "home-collection-grid grid min-w-0 gap-6 sm:grid-cols-2" : "home-card-rail grid snap-x snap-mandatory grid-flow-col auto-cols-[86%] gap-4 overflow-x-auto overscroll-x-contain px-1 pb-4 pt-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green min-[520px]:auto-cols-[48%] lg:grid-flow-row lg:auto-cols-auto lg:gap-6 lg:overflow-visible lg:pb-1",
          desktopColumns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-4",
        )}
        role="region"
        tabIndex={layout === "rail" ? 0 : undefined}
      >
        {items.map((item, index) => (
          <div
            className={cn("h-full min-w-0 snap-start", itemClassName)}
            key={index}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
