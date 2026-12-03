import type { ReactNode } from "react";
import type { MotionTagName } from "./motionTag";

type HoverCardProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTagName;
  /** Retained for call-site compatibility; hover feedback now uses CSS colors. */
  lift?: number;
  scale?: number;
};

export function HoverCard({ children, className, as: Tag = "div" }: HoverCardProps) {
  return <Tag className={className}>{children}</Tag>;
}
