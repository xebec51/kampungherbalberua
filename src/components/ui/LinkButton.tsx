import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "gold";
  className?: string;
};

const variants = {
  primary:
    "bg-herbal-green !text-white hover:bg-herbal-deep focus-visible:outline-herbal-green",
  secondary:
    "border border-herbal-green/70 bg-white !text-herbal-deep hover:bg-herbal-soft focus-visible:outline-herbal-brown",
  ghost:
    "!text-herbal-deep hover:bg-herbal-soft focus-visible:outline-herbal-brown",
  gold: "border border-herbal-gold bg-herbal-gold !text-herbal-deep hover:bg-[#f0cf64] focus-visible:outline-herbal-brown",
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 min-w-0 max-w-full items-center justify-center gap-3 rounded px-5 py-3 text-sm font-medium transition-colors duration-[160ms] focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
