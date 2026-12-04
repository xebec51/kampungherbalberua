import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SafeImage } from "@/components/ui/SafeImage";
import { PartnerLogos } from "@/components/ui/PartnerLogos";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teamMembers } from "@/data/team";

const profilePoints = [
  {label:"Wilayah",value:"RT 009/RW 006, Kelurahan Berua"},
  {label:"Pendekatan",value:"Kolaboratif dan berbasis warga"},
  {label:"Komitmen",value:"Informasi aman dan menjaga privasi"},
];
export function ProfileSection() {
  return <section className="home-section home-community"><Container>
    <div className="home-community-heading"><div><SectionHeading eyebrow="Tentang kampung" title="Tumbuh sehat bersama warga" description="Inisiatif lingkungan warga yang memadukan kebun TOGA, pemetaan kampung, pengelolaan lingkungan, dan edukasi pemanfaatan tradisional." /><LinkButton className="mt-6" href="/tentang" variant="ghost">Baca profil kampung</LinkButton></div><dl>{profilePoints.map(point=><div key={point.label}><dt>{point.label}</dt><dd>{point.value}</dd></div>)}</dl></div>
    <div className="home-heading-row mt-10"><h3 className="font-display text-2xl">Kontribusi lintas bidang</h3><LinkButton href="/tim" variant="ghost">Kenali seluruh tim KKN</LinkButton></div>
    <div className="home-team">{teamMembers.slice(0,4).map(member=><figure key={member.id}><SafeImage alt={`Foto ${member.name}`} src={member.photoPath} fallbackLabel={member.name} className="aspect-square !rounded-none !border-0" imageClassName="object-cover object-top" sizes="(max-width: 767px) 45vw, 25vw" /><figcaption><strong>{member.name}</strong><span>{member.studyProgram}</span></figcaption></figure>)}</div>
    <div className="home-collaborators"><p>KKN Universitas Hasanuddin bersama Pemerintah Kota Makassar</p><PartnerLogos singleRow /></div>
  </Container></section>;
}
