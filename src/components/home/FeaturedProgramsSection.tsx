import { Reveal } from "@/components/motion/Reveal";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredPrograms } from "@/data/programs";

export function FeaturedProgramsSection() {
  if (featuredPrograms.length === 0) {
    return null;
  }

  return (
    <section className="home-section bg-white py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Program kerja (proker) yang sedang dan telah dijalankan untuk mewujudkan Kampung Herbal Harmony."
              eyebrow="Program Kerja"
              title="Proker Kampung Herbal"
            />
            <LinkButton className="w-full sm:w-auto" href="/kinerja-rt" variant="secondary">
              Lihat Kinerja RT
            </LinkButton>
          </div>
        </Reveal>
        <HomeCardRail ariaLabel="Program kerja pilihan" className="mt-8">
          {featuredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
