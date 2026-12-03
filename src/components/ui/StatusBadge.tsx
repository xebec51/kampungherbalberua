import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  children: ReactNode;
  tone?: "green" | "brown" | "neutral";
  className?: string;
};

const toneClass = {
  green: "text-herbal-green",
  brown: "text-herbal-muted",
  neutral: "text-herbal-muted",
};

export function StatusBadge({
  children,
  tone = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center text-sm leading-5",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
