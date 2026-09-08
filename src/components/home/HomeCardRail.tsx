import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type HomeCardRailProps = {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  itemClassName?: string;
};

export function HomeCardRail({
  ariaLabel,
  children,
  className,
  itemClassName,
}: HomeCardRailProps) {
  const items = Children.toArray(children);

  return (
    <div className={cn("relative", className)}>
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-herbal-muted lg:hidden">
        <span className="h-px flex-1 bg-herbal-green/15" />
        <span>Geser untuk melihat pilihan lain</span>
      </div>
      <div
        aria-label={ariaLabel}
        className="home-card-rail grid snap-x snap-mandatory grid-flow-col auto-cols-[86%] gap-4 overflow-x-auto overscroll-x-contain px-1 pb-4 pt-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-brown min-[520px]:auto-cols-[48%] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-4 lg:overflow-visible lg:pb-1"
        role="region"
        tabIndex={0}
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
