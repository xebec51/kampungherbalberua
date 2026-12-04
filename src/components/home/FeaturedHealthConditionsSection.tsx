import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HealthConditionIcon } from "@/components/health-conditions/HealthConditionIcon";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getHealthConditions } from "@/lib/data/health-conditions";

export async function FeaturedHealthConditionsSection() {
  const conditions = await getHealthConditions();
  if (!conditions.length) return null;
  return <section className="home-section home-needs"><Container className="home-needs-layout">
    <div><SectionHeading eyebrow="Topik kesehatan" title="Jelajahi berdasarkan kebutuhan" description="Temukan materi edukasi umum dan tanaman dalam pemanfaatan tradisional." /><LinkButton className="mt-6" href="/penyakit" variant="ghost">Lihat semua topik <ArrowRight aria-hidden="true" className="size-5" /></LinkButton><p className="home-health-note">Informasi umum, bukan diagnosis atau pengganti konsultasi dengan tenaga kesehatan.</p></div>
    <div>{conditions.slice(0,4).map(condition => <Link className="home-need-entry" href={`/penyakit/${condition.slug}`} key={condition.id}>
      <HealthConditionIcon className="size-6 shrink-0" slug={condition.slug} /><div><h3>{condition.name}</h3><p>{condition.linkedPlants.length} tanaman terkait</p><p>{condition.shortDescription}</p></div><ArrowRight aria-hidden="true" className="size-5 shrink-0" />
    </Link>)}</div>
  </Container></section>;
}
