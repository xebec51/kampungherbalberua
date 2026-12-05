import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export function HeroSection() {
  return (
    <section className="home-hero home-hero-immersive">
      <Image
        alt=""
        aria-hidden="true"
        className="home-hero-background"
        fill
        preload
        fetchPriority="high"
        quality={76}
        sizes="100vw"
        src="/images/home/kampung-herbal-hero.webp"
      />
      <Container className="home-hero-content">
        <div className="hero-intro min-w-0">
          <p className="home-location">RT 009/RW 006 · Kelurahan Berua, Makassar</p>
          <h1>Kampung Herbal <span>Harmony Berua</span></h1>
          <p className="home-hero-description">Kenali tanaman obat keluarga, zona kesehatan, jalan tematik, dan karya warga di lingkungan Berua.</p>
          <div className="home-actions">
            <LinkButton href="/tanaman" variant="gold">Jelajahi Tanaman <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></LinkButton>
            <Link className="home-hero-secondary" href="/jalan">Lihat Jalan Tematik <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></Link>
          </div>
          <p className="home-hero-visual-note">Visual latar ilustratif</p>
        </div>
      </Container>
    </section>
  );
}
