import { Reveal } from "@/components/motion/Reveal";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { HerbaCodePlantCard } from "@/components/plants/HerbaCodePlantCard";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getHerbaCodePlantCatalog } from "@/lib/data/herbacode";

export async function FeaturedPlantsSection() {
  const plants = await getHerbaCodePlantCatalog();
  const featuredPlants = [...plants]
    .sort((left, right) => {
      const imageDifference =
        Number(Boolean(right.image || right.imageMedia)) -
        Number(Boolean(left.image || left.imageMedia));

      if (imageDifference !== 0) {
        return imageDifference;
      }

      const zoneDifference = right.zoneEntries.length - left.zoneEntries.length;

      return zoneDifference || left.localName.localeCompare(right.localName, "id");
    })
    .slice(0, 4);

  return (
    <section className="home-section home-plants bg-herbal-paper py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Cuplikan tanaman dari HerbaCode Kampung Herbal Harmony, termasuk tanaman yang muncul di beberapa zona kesehatan."
              eyebrow="Tanaman Pilihan"
              title="Kenali tanaman herbal kampung"
            />
            <div className="flex flex-wrap gap-3">
              <LinkButton className="w-full sm:w-auto" href="/tanaman" variant="secondary">
                Lihat Semua Tanaman
              </LinkButton>
            </div>
          </div>
        </Reveal>
        <HomeCardRail
          ariaLabel="Koleksi tanaman pilihan"
          className="mt-8"
          desktopColumns={2}
          layout="grid"
        >
          {featuredPlants.map((plant, index) => (
            <HerbaCodePlantCard key={plant.id} plant={plant} priority={index === 0} />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
