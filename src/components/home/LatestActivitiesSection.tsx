import { Reveal } from "@/components/motion/Reveal";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { ActivityCard } from "@/components/programs/ActivityCard";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredActivities } from "@/data/activities";

export function LatestActivitiesSection() {
  if (featuredActivities.length === 0) {
    return null;
  }

  return (
    <section className="home-section bg-herbal-cream py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Dokumentasi kegiatan yang telah siap dipublikasikan ditampilkan pada bagian ini."
              eyebrow="Kegiatan Terbaru"
              title="Ruang dokumentasi KKN dan Kampung Herbal"
            />
            <LinkButton className="w-full sm:w-auto" href="/kegiatan" variant="secondary">
              Lihat Kegiatan
            </LinkButton>
          </div>
        </Reveal>
        <HomeCardRail
          ariaLabel="Carousel kegiatan terbaru"
          className="mt-8"
        >
          {featuredActivities.slice(0, 4).map((activity) => (
            <ActivityCard activity={activity} key={activity.id} />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
