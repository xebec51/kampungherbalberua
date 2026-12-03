import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { PartnerLogos } from "@/components/ui/PartnerLogos";
import { SectionHeading } from "@/components/ui/SectionHeading";

const profilePoints = [
  { label: "Wilayah", value: "RT 009/RW 006, Kelurahan Berua" },
  { label: "Fokus", value: "Tanaman, lingkungan, dan edukasi umum" },
  { label: "Pendekatan", value: "Kolaboratif dan berbasis warga" },
  { label: "Komitmen", value: "Informasi aman dan menjaga privasi" },
];

export function ProfileSection() {
  return (
    <section className="home-section border-t border-herbal-green/15 bg-herbal-cream py-12 sm:py-16 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            description="Inisiatif lingkungan warga yang memadukan kebun TOGA, pemetaan kampung, pengelolaan lingkungan, dan edukasi pemanfaatan tradisional."
            eyebrow="Tentang Kampung"
            title="Tumbuh sehat bersama warga"
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkButton href="/tentang">Baca Profil Kampung</LinkButton>
            <LinkButton href="/tim" variant="ghost">
              Kenali Tim KKN
              <ArrowRight aria-hidden="true" className="ml-2 h-4.5 w-4.5" />
            </LinkButton>
          </div>
        </Reveal>
        <Reveal>
          <dl className="divide-y divide-herbal-green/15 border-t border-herbal-green/15">
            {profilePoints.map((item) => (
              <div className="grid gap-2 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4" key={item.label}>
                <dt className="text-sm text-herbal-muted">{item.label}</dt>
                <dd className="text-base leading-7 text-herbal-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-t border-herbal-green/15 pt-6">
            <h3 className="text-sm font-medium text-herbal-ink">Kolaborasi Program</h3>
            <p className="mt-2 text-sm leading-6 text-herbal-muted">
              KKN Universitas Hasanuddin bersama Pemerintah Kota Makassar.
            </p>
            <PartnerLogos className="mt-4" singleRow />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
