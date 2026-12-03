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
    description: "Kenali tanaman yang dikenalkan dalam katalog Kampung Herbal Harmony.",
    href: "/tanaman",
  },
  {
    icon: HeartPulse,
    title: "Zona Kesehatan",
    description: "Lihat tanaman dan manfaat sesuai zona HerbaCode.",
    href: "/zona-kesehatan",
  },
  {
    icon: Map,
    title: "Peta Kampung",
    description: "Pahami pembagian zona edukasi kesehatan di wilayah kampung.",
    href: "/peta",
  },
  {
    icon: Route,
    title: "Jalan Tematik",
    description: "Jelajahi sembilan jalan tematik beserta tanaman yang tercatat.",
    href: "/jalan",
  },
];

export function QuickAccessSection() {
  return (
    <section aria-labelledby="akses-cepat-title" className="home-section bg-herbal-cream py-12 sm:py-16">
      <Container>
        <Reveal className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-herbal-brown sm:text-sm">
              Mulai dari sini
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-herbal-ink sm:text-3xl" id="akses-cepat-title">
              Apa yang ingin Anda jelajahi?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-herbal-muted">
            Pilih jalur tercepat menuju informasi yang Anda butuhkan.
          </p>
        </Reveal>
        <StaggerGroup className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => (
            <StaggerItem key={item.href}>
              <Link
                className="group relative flex h-full min-h-28 items-start gap-4 rounded-[var(--radius-card)] border border-herbal-green/10 bg-white/92 p-4 shadow-sm transition hover:-translate-y-1 hover:border-herbal-green/25 hover:bg-herbal-soft/70 hover:shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herbal-brown min-[360px]:block min-[360px]:min-h-40 sm:min-h-48 sm:p-5"
                href={item.href}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-herbal-green text-white shadow-[0_10px_24px_rgba(12,62,34,0.2)] sm:h-12 sm:w-12">
                  <item.icon aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <span className="min-w-0 flex-1 min-[360px]:mt-4 min-[360px]:block sm:mt-5">
                  <span className="block pr-7 text-base font-bold leading-tight text-herbal-ink group-hover:text-herbal-green sm:text-lg">
                    {item.title}
                  </span>
                  <span className="mt-1.5 line-clamp-2 block text-xs leading-5 text-herbal-muted sm:mt-2 sm:text-sm sm:leading-6">
                    {item.description}
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="absolute right-4 top-4 h-5 w-5 text-herbal-green transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:right-5 sm:top-5" />
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
