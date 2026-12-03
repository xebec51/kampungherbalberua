import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BrandCardProps = {
  children: ReactNode;
  className?: string;
  as?: "article" | "section" | "div";
  variant?: "panel" | "section";
};

export function BrandCard({
  as: Component = "article",
  children,
  className,
  variant = "panel",
}: BrandCardProps) {
  return (
    <Component
      className={cn(
        variant === "section"
          ? "h-full border-t border-herbal-green/20 py-6"
          : "h-full rounded-[var(--radius-card)] border border-herbal-green/15 bg-white p-5",
        className,
      )}
    >
      {children}
    </Component>
  );
}
