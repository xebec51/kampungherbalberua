import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { getPublishedStreets } from "@/lib/data/streets";

export async function HeroSection() {
  const streets = await getPublishedStreets();
  const street = streets.find((item) => item.slug === "digestia") ?? streets[0];
  return (
    <section className="home-hero">
      <Container className="home-hero-grid">
        <div className="hero-intro min-w-0">
          <p className="home-location">RT 009/RW 006 · Kelurahan Berua, Makassar</p>
          <h1>Kampung Herbal <span>Harmony Berua</span></h1>
          <p className="home-hero-description">Kenali tanaman obat keluarga, zona kesehatan, jalan tematik, dan karya warga di lingkungan Berua.</p>
          <div className="home-actions">
            <LinkButton href="/tanaman" variant="gold">Jelajahi Tanaman <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></LinkButton>
            <Link className="home-hero-secondary" href="/jalan">Lihat Jalan Tematik <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></Link>
          </div>
        </div>
        {street?.imagePath ? <div className="home-hero-document">
          <SafeImage alt={street.imageAlt} className="aspect-[4/3] !rounded-none !border-0" imageClassName="object-contain" fallbackLabel={`Dokumentasi ${street.streetName}`} priority sizes="(max-width: 767px) 100vw, 55vw" src={street.imagePath} />
          <div className="home-document-caption"><Link href={`/jalan/${street.slug}`}>{street.streetName} · Kampung Herbal Harmony</Link><p>{street.attributionText}</p></div>
        </div> : null}
      </Container>
    </section>
  );
}
