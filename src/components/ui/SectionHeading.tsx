import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  tone?: "light" | "dark";
};

export function SectionHeading({
  as: Heading = "h2",
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  return (
    <div className="section-heading max-w-3xl">
      {eyebrow ? (
        <p
          className={cn(
            "text-sm font-medium",
            tone === "dark" ? "text-herbal-gold" : "text-herbal-brown",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          "font-display mt-3 text-balance font-normal leading-[1.25]",
          Heading === "h1"
            ? "text-[clamp(2rem,4vw,3rem)]"
            : "text-[clamp(1.75rem,3vw,2.25rem)]",
          tone === "dark" ? "text-white" : "text-herbal-ink",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <div
          className={cn(
            "mt-4 max-w-2xl text-pretty text-base leading-7",
            tone === "dark" ? "text-white/78" : "text-herbal-muted",
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}
