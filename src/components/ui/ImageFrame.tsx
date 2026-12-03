import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ImageFrameProps = {
  children: ReactNode;
  className?: string;
};

export function ImageFrame({ children, className }: ImageFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-card)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
