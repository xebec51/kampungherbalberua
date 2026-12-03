import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";
import { getHerbaCodePlantCatalog } from "@/lib/data/herbacode";
import { getPublishedStreets } from "@/lib/data/streets";

export async function HeroSection() {
  const [plants, streets] = await Promise.all([
    getHerbaCodePlantCatalog(),
    getPublishedStreets(),
  ]);
  const plant = plants.find((item) => item.slug === "pegagan" && item.imageMedia)
    ?? plants.find((item) => item.imageMedia && item.imageMedia.imageType !== "illustration");
  const street = streets.find((item) => item.slug === "digestia") ?? streets[0];

  return (
    <section className="border-b border-herbal-green/15 bg-herbal-cream py-10 sm:py-14 lg:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="hero-intro">
          <p className="text-sm leading-6 text-herbal-brown">
            RT 009/RW 006 · Kelurahan Berua
          </p>
          <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.5rem,5vw,4rem)] leading-[1.1] text-herbal-ink">
            Kampung Herbal Harmony Berua
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-herbal-muted sm:text-lg">
            Kenali tanaman obat keluarga, zona kesehatan, jalan tematik,
            dan karya warga RT 009/RW 006 Kelurahan Berua.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-herbal-green px-5 py-3 text-base font-medium text-white transition-colors hover:bg-herbal-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green"
              href="/tanaman"
            >
              Jelajahi Tanaman
              <ArrowRight aria-hidden="true" className="h-4.5 w-4.5" />
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-lg px-4 py-3 text-base font-medium text-herbal-green underline decoration-herbal-green/35 underline-offset-4 transition-colors hover:bg-herbal-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-green"
              href="/jalan"
            >
              Lihat Jalan Tematik
            </Link>
          </div>
        </div>
        <div className="min-w-0">
          {plant?.imageMedia ? (
            <>
              <SafeImage
                attributionDisplay="disclosure"
                alt={`Tanaman ${plant.localName}`}
                className="aspect-[5/4] !rounded-lg !border-0 !shadow-none"
                fallbackLabel={`Tanaman ${plant.localName}`}
                imageClassName="object-cover"
                media={plant.imageMedia}
                priority
                showAttribution
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
              <div className="mt-4 border-l-2 border-herbal-green pl-4">
                <p className="text-sm text-herbal-muted">Tanaman dalam katalog</p>
                <h2 className="mt-1 text-lg font-medium text-herbal-ink">{plant.localName}</h2>
                {plant.scientificName ? <p className="text-sm italic text-herbal-muted">{plant.scientificName}</p> : null}
              </div>
            </>
          ) : street?.imagePath ? (
            <figure>
              <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-herbal-mist">
                <Image alt={street.imageAlt} className="object-cover" fill preload sizes="(max-width: 1023px) 100vw, 50vw" src={street.imagePath} />
              </div>
              <figcaption className="mt-4 border-l-2 border-herbal-green pl-4 text-sm text-herbal-muted">
                <span className="block text-base font-medium text-herbal-ink">{street.streetName}</span>
                {street.attributionText}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
