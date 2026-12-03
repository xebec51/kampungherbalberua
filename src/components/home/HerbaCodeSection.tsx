import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { StaggerItem } from "@/components/motion/StaggerItem";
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
    <section className="home-section border-y border-herbal-green/10 bg-herbal-mist py-12 sm:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              description="HerbaCode menghubungkan tanaman, zona kesehatan, bagian yang digunakan, perhatian, dan pemanfaatan tradisional dalam data yang mudah ditelusuri."
              eyebrow="HerbaCode"
              title="Data tanaman dan zona dari dokumen HerbaCode"
            />
          </Reveal>
          <div className="mt-6">
            <LinkButton className="w-full sm:w-auto" href="/tanaman" variant="secondary">
              Jelajahi Katalog Tanaman
            </LinkButton>
          </div>
        </div>
        <StaggerGroup as="dl" className="grid grid-cols-3 gap-3 sm:gap-4">
          <StaggerItem>
            <Metric label="Zona" value={zones.length} />
          </StaggerItem>
          <StaggerItem>
            <Metric label="Tanaman unik" value={uniquePlantCount} />
          </StaggerItem>
          <StaggerItem>
            <Metric label="Relasi tanaman-zona" value={relationCount} />
          </StaggerItem>
        </StaggerGroup>
      </Container>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="h-full border-l border-herbal-green/25 pl-4">
      <dt className="text-sm leading-6 text-herbal-muted">
        {label}
      </dt>
      <dd className="mt-3 text-3xl font-medium tabular-nums text-herbal-ink sm:text-4xl">
        {value}
      </dd>
    </div>
  );
}
