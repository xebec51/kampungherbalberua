import { Reveal } from "@/components/motion/Reveal";
import { StreetCard } from "@/components/streets/StreetCard";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedStreets } from "@/lib/data/streets";

export async function FeaturedStreetsSection() {
  const streets = await getPublishedStreets();

  if (streets.length === 0) {
    return null;
  }

  const featuredStreets = streets.slice(0, 4);

  return (
    <section className="home-section bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Sembilan jalan tematik ditata sebagai penanda fisik kampung. Setiap jalan memakai foto papan asli dan daftar tanaman dari katalog poster."
              eyebrow="Jalan Tematik"
              title="Rute tematik Kampung Herbal"
            />
            <LinkButton className="w-full sm:w-auto" href="/jalan" variant="secondary">
              Lihat Semua Jalan
            </LinkButton>
          </div>
        </Reveal>
        <HomeCardRail
          ariaLabel="Carousel jalan tematik"
          className="mt-8"
          desktopColumns={2}
        >
          {featuredStreets.map((street, index) => (
            <StreetCard key={street.slug} layout="row" priority={index === 0} street={street} />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
