import { Reveal } from "@/components/motion/Reveal";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { HerbaCodeZoneCard } from "@/components/zones/HerbaCodeZoneCard";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getHerbaCodeZoneSummaries } from "@/lib/data/herbacode";

export async function FeaturedHealthZonesSection() {
  const zones = await getHerbaCodeZoneSummaries();
  const featuredZones = zones.slice(0, 4);

  return (
    <section className="home-section home-zones py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Zona HerbaCode mengelompokkan tanaman berdasarkan tema kesehatan dan menyimpan manfaat sesuai zona masing-masing."
              eyebrow="Zona Kesehatan"
              title="Kenali tanaman menurut zona kesehatan"
              tone="dark"
            />
            <LinkButton className="w-full sm:w-auto" href="/zona-kesehatan" variant="gold">
              Lihat Semua Zona
            </LinkButton>
          </div>
        </Reveal>
        <HomeCardRail
          ariaLabel="Carousel zona kesehatan"
          className="mt-8"
          desktopColumns={2}
          layout="grid"
        >
          {featuredZones.map((zone) => (
            <HerbaCodeZoneCard key={zone.zoneCode} zone={zone} />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
