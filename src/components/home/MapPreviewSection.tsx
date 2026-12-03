import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { communityMapConfig } from "@/data/map-config";

export function MapPreviewSection() {
  return (
    <section className="home-section relative overflow-hidden bg-herbal-cream py-12 sm:py-16 lg:py-20">
      <Container className="relative">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Lihat susunan jalan tematik, zona edukasi, dan fasilitas kampung tanpa menampilkan titik rumah atau data pribadi warga."
              eyebrow="Pemetaan Kampung"
              title={communityMapConfig.mapTitle}
            />
            <LinkButton className="w-full shrink-0 sm:w-auto" href="/peta" variant="secondary">
              Lihat Peta Kampung
            </LinkButton>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.65fr)] lg:items-stretch">
          <Reveal>
            <Link
              aria-label={`Buka ${communityMapConfig.mapTitle} lengkap`}
              className="group relative block h-full min-h-80 overflow-hidden rounded-[var(--radius-panel)] border border-herbal-green/12 bg-white p-3 shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-brown sm:p-4"
              href="/peta"
            >
              <div className="relative h-full min-h-72 overflow-hidden rounded-2xl bg-white sm:min-h-[28rem]">
                <Image
                  alt={`Peta visual ${communityMapConfig.locationName}`}
                  className="object-contain transition duration-500 group-hover:scale-[1.015]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  src={communityMapConfig.mapImageSrc}
                />
              </div>
              <div className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 text-sm font-bold text-herbal-deep shadow-lg backdrop-blur sm:inset-x-8 sm:bottom-8">
                <span>{communityMapConfig.mapStatus}</span>
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-herbal-green transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.08}>
              <div className="h-full rounded-[var(--radius-panel)] border border-herbal-green/12 bg-herbal-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-herbal-gold text-herbal-ink">
                  <MapPin aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold leading-tight sm:text-2xl">
                  Lokasi {communityMapConfig.locationName}
                </h3>
                <address className="mt-4 not-italic text-sm leading-7 text-white/74">
                  {communityMapConfig.regionLines.map((line) => (
                    <span className="block" key={line}>{line}</span>
                  ))}
                </address>
                <a
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-herbal-gold px-4 py-2.5 text-sm font-bold text-herbal-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herbal-gold"
                  href={communityMapConfig.googleMapsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Buka di Google Maps
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-[var(--radius-card)] border border-herbal-green/12 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-herbal-green" />
                  <div>
                    <h3 className="text-sm font-bold text-herbal-ink">Peta yang menjaga privasi</h3>
                    <p className="mt-1.5 text-sm leading-6 text-herbal-muted">
                      Dokumentasi visual ini tidak memuat nama, nomor telepon,
                      maupun data kesehatan perorangan.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-herbal-green/10 pt-4 text-sm text-herbal-muted">
                  <strong className="text-2xl text-herbal-green">9</strong>
                  <span>jalan tematik terpetakan</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-herbal-muted">
          Mencari data program terbaru?{" "}
          <Link className="inline-flex min-h-11 items-center font-bold text-herbal-green underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herbal-brown" href="/kinerja-rt#peta-kelompok-usia">
            Lihat peta persebaran kelompok usia
          </Link>
        </p>
      </Container>
    </section>
  );
}
