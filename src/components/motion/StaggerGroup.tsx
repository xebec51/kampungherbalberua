import type { ReactNode } from "react";
import type { MotionTagName } from "./motionTag";

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTagName;
  staggerDelay?: number;
  delayChildren?: number;
  amount?: "some" | "all" | number;
};

export function StaggerGroup({ children, className, as: Tag = "div" }: StaggerGroupProps) {
  return <Tag className={className}>{children}</Tag>;
}
