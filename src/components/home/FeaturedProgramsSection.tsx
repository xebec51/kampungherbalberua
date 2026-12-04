import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredPrograms } from "@/data/programs";
import { getProgramStatusLabel } from "@/lib/formatters";

export function FeaturedProgramsSection() {
  if (!featuredPrograms.length) return null;
  return <section className="home-section home-programs"><Container className="home-program-layout">
    <div><SectionHeading eyebrow="Program kerja" title="Dikerjakan bersama. Dicatat agar berlanjut." description="Program kerja bidang lingkungan, edukasi, dan pengelolaan informasi Kampung Herbal." /><LinkButton className="mt-6" href="/kinerja-rt" variant="ghost">Lihat Kinerja RT</LinkButton><p className="home-health-note">Status dan progres ditampilkan sesuai pendataan program.</p></div>
    <div className="home-program-list">{featuredPrograms.map((program,index)=><article key={program.id}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div><p>{program.category}</p><h3>{program.title}</h3><p>{program.description}</p><p className="home-program-status">{getProgramStatusLabel(program.status)} · Progres: {program.progress == null ? "Pendataan" : `${program.progress}%`}</p></div></article>)}</div>
  </Container></section>;
}
