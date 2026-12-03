import Link from "next/link";
import { ArrowUpRight, HeartPulse, Map, Route, Sprout } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";

const quickLinks = [
  {
    icon: Sprout,
    title: "Tanaman TOGA",
    description: "Nama tanaman, bagian yang digunakan, dan pemanfaatan tradisional.",
    href: "/tanaman",
  },
  {
    icon: HeartPulse,
    title: "Zona Kesehatan",
    description: "Tanaman dan materi edukasi menurut zona HerbaCode.",
    href: "/zona-kesehatan",
  },
  {
    icon: Map,
    title: "Peta Kampung",
    description: "Denah wilayah, jalan tematik, dan lokasi kompleks.",
    href: "/peta",
  },
  {
    icon: Route,
    title: "Jalan Tematik",
    description: "Dokumentasi papan dan tanaman pada sembilan jalan.",
    href: "/jalan",
  },
];

export function QuickAccessSection() {
  return (
    <section aria-labelledby="akses-cepat-title" className="home-section bg-herbal-cream py-12 sm:py-16">
      <Container>
        <Reveal className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-herbal-brown sm:text-sm">
              Mulai dari sini
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl leading-tight text-herbal-ink sm:text-4xl" id="akses-cepat-title">
              Apa yang ingin Anda jelajahi?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-herbal-muted">
            Pilih jalur tercepat menuju informasi yang Anda butuhkan.
          </p>
        </Reveal>
        <StaggerGroup className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => (
            <StaggerItem key={item.href}>
              <Link
                className="group grid h-full grid-cols-[1.125rem_1fr_1.125rem] items-start gap-3 border-t border-herbal-green/20 py-5 transition-colors hover:border-herbal-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green"
                href={item.href}
              >
                <span className="mt-1 text-herbal-green">
                  <item.icon aria-hidden="true" className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-medium leading-6 text-herbal-ink group-hover:text-herbal-green">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-herbal-muted">
                    {item.description}
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="mt-1 h-4.5 w-4.5 text-herbal-muted" />
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
