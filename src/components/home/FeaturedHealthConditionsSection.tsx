import { Reveal } from "@/components/motion/Reveal";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { HealthConditionCard } from "@/components/health-conditions/HealthConditionCard";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getHealthConditions } from "@/lib/data/health-conditions";

export async function FeaturedHealthConditionsSection() {
  const healthConditions = await getHealthConditions();

  if (healthConditions.length === 0) {
    return null;
  }

  const featuredConditions = healthConditions.slice(0, 4);

  return (
    <section className="home-section bg-gradient-to-b from-herbal-soft to-white py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Temukan materi edukasi umum dan tanaman yang secara tradisional digunakan untuk membantu sesuai topik kesehatan."
              eyebrow="Topik Kesehatan"
              title="Jelajahi berdasarkan kebutuhan"
            />
            <LinkButton className="w-full sm:w-auto" href="/penyakit" variant="secondary">
              Lihat Semua Topik
            </LinkButton>
          </div>
        </Reveal>
        <HomeCardRail
          ariaLabel="Carousel topik kesehatan"
          className="mt-8"
        >
          {featuredConditions.map((healthCondition) => (
            <HealthConditionCard
              healthCondition={healthCondition}
              key={healthCondition.id}
            />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
