import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HoverCard } from "@/components/motion/HoverCard";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[46rem] items-center overflow-hidden bg-herbal-deep text-white sm:min-h-[48rem] lg:min-h-[50rem]">
      <Image
        alt="Lorong Kampung Herbal Berua dengan pot tanaman obat keluarga di pagi hari"
        className="absolute inset-0 -z-30 h-full w-full object-cover object-[62%_center] sm:object-center"
        fetchPriority="high"
        fill
        preload
        quality={76}
        sizes="100vw"
        src="/images/home/kampung-herbal-hero.webp"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(5,31,19,0.96)_0%,rgba(8,39,25,0.84)_48%,rgba(8,39,25,0.38)_100%)]" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(5,31,19,0.38)_0%,rgba(5,31,19,0.12)_42%,rgba(5,31,19,0.96)_100%)]" />
      <Container className="flex min-h-[46rem] items-end pb-28 pt-32 sm:min-h-[48rem] sm:pb-32 lg:min-h-[50rem] lg:items-center lg:pb-24 lg:pt-32">
        <StaggerGroup amount={0.35} className="max-w-4xl" staggerDelay={0.1}>
          <StaggerItem>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.15em] text-herbal-gold backdrop-blur sm:text-sm">
              <MapPin aria-hidden="true" className="h-4 w-4" />
              RT 009/RW 006 Kelurahan Berua
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.25rem,7vw,5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white drop-shadow-[0_5px_24px_rgba(0,0,0,0.72)]">
              Kampung Herbal Harmony Berua
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-white/85 drop-shadow-[0_3px_16px_rgba(0,0,0,0.5)] sm:text-lg sm:leading-8">
              Portal digital untuk menjelajahi tanaman, zona kesehatan, jalan
              tematik, dan karya warga dalam satu pengalaman yang mudah
              dipahami.
            </p>
          </StaggerItem>
          <StaggerItem
            as="div"
            className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
          >
            <Link
              className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-gold"
              href="/tanaman"
            >
              <HoverCard
                as="div"
                className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-herbal-gold px-7 py-3 text-base font-bold !text-herbal-ink shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition-colors hover:bg-white"
              >
                Jelajahi Tanaman
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </HoverCard>
            </Link>
            <Link
              className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="/jalan"
            >
              <HoverCard
                as="div"
                className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/[0.55] bg-white/[0.12] px-7 py-3 text-base font-bold text-white shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur transition-colors hover:bg-white hover:!text-[#111b15]"
              >
                <Leaf aria-hidden="true" className="h-5 w-5" />
                Lihat Jalan Tematik
              </HoverCard>
            </Link>
          </StaggerItem>
          <StaggerItem>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/72">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-herbal-gold" />Edukasi umum</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-herbal-gold" />Peta kampung</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-herbal-gold" />Produk warga</li>
            </ul>
          </StaggerItem>
        </StaggerGroup>
      </Container>
    </section>
  );
}
