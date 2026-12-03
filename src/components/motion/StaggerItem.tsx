import type { ReactNode } from "react";
import type { MotionTagName } from "./motionTag";

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTagName;
  distance?: number;
  duration?: number;
};

export function StaggerItem({ children, className, as: Tag = "div" }: StaggerItemProps) {
  return <Tag className={className}>{children}</Tag>;
}
