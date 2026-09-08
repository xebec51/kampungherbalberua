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
    <section className="home-section brand-pattern relative overflow-hidden bg-herbal-deep py-16 text-white sm:py-20">
      <Container className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div>
          <Reveal>
            <SectionHeading
              description="HerbaCode menghubungkan tanaman, zona kesehatan, bagian yang digunakan, perhatian, dan pemanfaatan tradisional dalam data yang mudah ditelusuri."
              eyebrow="HerbaCode"
              title="Data tanaman dan zona dari dokumen HerbaCode"
              tone="dark"
            />
          </Reveal>
          <div className="mt-6">
            <LinkButton className="w-full sm:w-auto" href="/tanaman" variant="secondary">
              Jelajahi Katalog Tanaman
            </LinkButton>
          </div>
        </div>
        <StaggerGroup as="dl" className="grid grid-cols-3 gap-2.5 sm:gap-4">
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
    <div className="h-full rounded-2xl border border-white/12 bg-white/[0.09] p-3 shadow-sm backdrop-blur sm:p-5">
      <dd className="text-2xl font-bold tracking-[-0.03em] text-herbal-gold sm:text-4xl">
        {value}
      </dd>
      <dt className="mt-2 text-[0.68rem] font-bold leading-tight text-white/70 sm:text-sm">
        {label}
      </dt>
    </div>
  );
}
