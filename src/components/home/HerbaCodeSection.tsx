import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getHerbaCodePlantCatalog,
  getHerbaCodeZoneSummaries,
} from "@/lib/data/herbacode";
import { getPosterPlantCatalog } from "@/lib/data/poster-plants";
import { buildUnifiedPlantCatalog } from "@/lib/plant-catalog-filter";

export async function HerbaCodeSection() {
  const [herbaCodePlants, posterPlants, zones] = await Promise.all([
    getHerbaCodePlantCatalog(),
    getPosterPlantCatalog(),
    getHerbaCodeZoneSummaries(),
  ]);
  const uniquePlantCount = buildUnifiedPlantCatalog(posterPlants, herbaCodePlants)
    .length;
  const relationCount = herbaCodePlants.reduce(
    (total, plant) => total + plant.zoneEntries.length,
    0,
  );

  return (
    <section className="home-section home-herbacode py-12 sm:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              description="HerbaCode menghubungkan tanaman, zona kesehatan, bagian yang digunakan, perhatian, dan pemanfaatan tradisional dalam data yang mudah ditelusuri."
              eyebrow="HerbaCode"
              title="Dari papan di kampung, ke pengetahuan bersama"
              tone="dark"
            />
          </Reveal>
          <div className="mt-6">
            <LinkButton className="w-full sm:w-auto" href="/tanaman" variant="gold">
              Jelajahi Katalog Tanaman
            </LinkButton>
          </div>
        </div>
        <StaggerGroup as="dl" className="home-metrics">
            <Metric label="Zona" value={zones.length} />
            <Metric label="Tanaman unik" value={uniquePlantCount} />
            <Metric label="Relasi tanaman-zona" value={relationCount} />
        </StaggerGroup>
      </Container>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="home-metric">
      <dt className="text-sm leading-6 text-herbal-muted">
        {label}
      </dt>
      <dd className="mt-3 text-3xl font-medium tabular-nums text-herbal-ink sm:text-4xl">
        {value}
      </dd>
    </div>
  );
}
