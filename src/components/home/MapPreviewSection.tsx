import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { communityMapConfig } from "@/data/map-config";

export function MapPreviewSection() {
  return (
    <section className="home-section home-map border-y border-herbal-green/10 bg-herbal-mist py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            description="Lihat susunan jalan tematik, zona edukasi, dan fasilitas kampung tanpa menampilkan titik rumah atau data pribadi warga."
            eyebrow="Pemetaan Kampung"
            title={communityMapConfig.mapTitle}
          />
          <LinkButton className="shrink-0" href="/peta" variant="ghost">Lihat Peta Kampung</LinkButton>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_0.75fr] lg:items-center lg:gap-12">
          <Link
            aria-label={`Buka ${communityMapConfig.mapTitle} lengkap`}
            className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green"
            href="/peta"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-herbal-green/15 bg-white">
              <Image alt={`Peta visual ${communityMapConfig.locationName}`} className="object-contain" fill sizes="(max-width: 1023px) 100vw, 66vw" src={communityMapConfig.mapImageSrc} />
            </div>
            <p className="mt-3 flex items-center justify-between gap-3 text-sm font-medium text-herbal-green">
              {communityMapConfig.mapStatus}
              <ArrowUpRight aria-hidden="true" className="h-4.5 w-4.5" />
            </p>
          </Link>
          <div>
            <h3 className="text-xl font-medium leading-8 text-herbal-ink">
              Lokasi {communityMapConfig.locationName}
            </h3>
            <address className="mt-4 text-base not-italic leading-7 text-herbal-muted">
              {communityMapConfig.regionLines.map((line) => <span className="block" key={line}>{line}</span>)}
            </address>
            <a
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-herbal-green px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-herbal-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green"
              href={communityMapConfig.googleMapsUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Buka di Google Maps
              <ArrowUpRight aria-hidden="true" className="h-4.5 w-4.5" />
            </a>
            <div className="mt-8 border-t border-herbal-green/20 pt-6">
              <h3 className="text-base font-medium text-herbal-ink">Peta yang menjaga privasi</h3>
              <p className="mt-2 text-sm leading-6 text-herbal-muted">
                Dokumentasi visual ini tidak memuat nama, nomor telepon, maupun data kesehatan perorangan.
              </p>
              <p className="mt-4 text-sm text-herbal-muted"><strong className="text-xl tabular-nums text-herbal-ink">9</strong> jalan tematik terpetakan</p>
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-herbal-green/15 pt-6 text-sm leading-7 text-herbal-muted">
          Mencari data program terbaru?{" "}
          <Link className="inline-flex min-h-11 items-center font-medium text-herbal-green underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-herbal-green" href="/kinerja-rt#peta-kelompok-usia">
            Lihat peta persebaran kelompok usia
          </Link>
        </p>
      </Container>
    </section>
  );
}
