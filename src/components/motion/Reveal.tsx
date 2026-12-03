import type { ReactNode } from "react";
import type { MotionTagName } from "./motionTag";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: MotionTagName;
  delay?: number;
  distance?: number;
  duration?: number;
  amount?: number;
};

/** Reading content stays visible without hydration or an intersection observer. */
export function Reveal({ children, className, as: Tag = "div" }: RevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
