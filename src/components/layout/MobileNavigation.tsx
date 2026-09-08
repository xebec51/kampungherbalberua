"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/data/navigation";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { hasActiveChild } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type MobileNavigationProps = {
  tone?: "default" | "hero" | "solid";
};

export function MobileNavigation({ tone = "default" }: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => desktopQuery.removeEventListener("change", handleDesktopChange);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div
      className="relative lg:hidden"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false);
        }
      }}
      ref={rootRef}
    >
      <button
        aria-controls={menuId}
        aria-expanded={open}
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        className={cn(
          "inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2",
          tone === "hero"
            ? "border-white/[0.35] bg-white/[0.14] text-white backdrop-blur hover:bg-white/[0.22] focus-visible:outline-white"
            : tone === "solid"
              ? "border-white/[0.25] bg-white text-herbal-deep hover:bg-herbal-soft focus-visible:outline-white"
              : "border-herbal-green/20 bg-white text-herbal-deep hover:bg-herbal-soft focus-visible:outline-herbal-brown",
        )}
        onClick={() => setOpen((current) => !current)}
        ref={triggerRef}
        type="button"
      >
        <span
          aria-hidden="true"
          className={cn(
            "relative block h-0.5 w-5 rounded-full bg-current transition before:absolute before:left-0 before:h-0.5 before:w-5 before:rounded-full before:bg-current before:transition after:absolute after:left-0 after:h-0.5 after:w-5 after:rounded-full after:bg-current after:transition",
            open
              ? "rotate-45 before:top-0 before:rotate-90 after:top-0 after:opacity-0"
              : "before:-top-1.5 after:top-1.5",
          )}
        />
      </button>

      {open ? (
        <div
          className="absolute right-0 top-[calc(100%+0.65rem)] z-50 max-h-[calc(100dvh-5.75rem)] w-[26rem] max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-herbal-green/15 bg-herbal-cream/98 p-3 text-herbal-ink shadow-[0_24px_70px_rgba(7,25,15,0.28)] backdrop-blur-xl sm:p-4"
          id={menuId}
        >
          <div className="mb-3 border-b border-herbal-green/10 px-1 pb-3">
            <p className="text-sm font-bold text-herbal-deep">Menu utama</p>
            <p className="mt-0.5 text-xs leading-relaxed text-herbal-muted">
              Jelajahi informasi dan layanan Kampung Herbal Berua.
            </p>
          </div>

          <nav aria-label="Navigasi mobile" className="grid gap-1.5">
            {mainNavigation.map((item, index) => {
              if (item.type === "group") {
                const active = hasActiveChild(pathname, item.children);
                const groupHeadingId = `${menuId}-group-${index}`;

                return (
                  <section
                    aria-labelledby={groupHeadingId}
                    className="rounded-xl border border-herbal-green/10 bg-white/75 p-2"
                    key={item.label}
                  >
                    <p
                      className={cn(
                        "px-2 pb-1 pt-1 text-xs font-bold uppercase tracking-[0.14em]",
                        active ? "text-herbal-green" : "text-herbal-muted",
                      )}
                      id={groupHeadingId}
                    >
                      {item.label}
                    </p>
                    <div className="grid gap-1">
                      {item.children.map((child) => (
                        <NavigationLink
                          href={child.href}
                          key={child.href}
                          label={child.label}
                          mobile
                          nested
                          onClick={() => setOpen(false)}
                        />
                      ))}
                    </div>
                  </section>
                );
              }

              return (
                <NavigationLink
                  href={item.href}
                  key={item.href}
                  label={item.label}
                  mobile
                  onClick={() => setOpen(false)}
                  variant={item.type === "cta" ? "cta" : "link"}
                />
              );
            })}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
