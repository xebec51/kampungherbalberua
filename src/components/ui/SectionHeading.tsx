import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p
          className={cn(
            "text-xs font-bold uppercase tracking-[0.16em] sm:text-sm",
            tone === "dark" ? "text-herbal-gold" : "text-herbal-brown",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-3 text-balance text-[clamp(1.75rem,4vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.025em]",
          tone === "dark" ? "text-white" : "text-herbal-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <div
          className={cn(
            "mt-4 max-w-2xl text-pretty text-sm leading-6 sm:text-base sm:leading-7",
            tone === "dark" ? "text-white/78" : "text-herbal-muted",
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  );
}
