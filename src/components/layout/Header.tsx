"use client";

import { useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { NavigationDropdown } from "@/components/layout/NavigationDropdown";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { Container } from "@/components/ui/Container";
import { mainNavigation } from "@/data/navigation";

export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="public-header sticky inset-x-0 top-0 z-50 border-b border-white/15 bg-herbal-green text-white">
      <Container className="relative flex min-h-18 items-center justify-between gap-4 lg:min-h-20">
        <Logo className="min-w-0" priority tone="solid" />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {mainNavigation.map((item) => item.type === "group" ? (
            <NavigationDropdown
              item={item}
              key={item.label}
              onOpenChange={(open) => setOpenDropdown(open ? item.label : null)}
              open={openDropdown === item.label}
              tone="solid"
            />
          ) : (
            <NavigationLink
              href={item.href}
              key={item.href}
              label={item.label}
              onClick={() => setOpenDropdown(null)}
              tone="solid"
              variant={item.type === "cta" ? "cta" : "link"}
            />
          ))}
        </nav>
        <MobileNavigation tone="solid" />
      </Container>
    </header>
  );
}
