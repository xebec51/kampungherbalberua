import { ArrowRight, BadgeCheck } from "lucide-react";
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
    <section className="home-section relative overflow-hidden bg-herbal-mist py-12 sm:py-16 lg:py-20">
      <Container className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <Reveal>
          <div className="flex h-full flex-col rounded-[var(--radius-panel)] bg-herbal-deep p-6 text-white shadow-[var(--shadow-soft)] sm:p-8 lg:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-herbal-gold text-herbal-ink">
              <BadgeCheck aria-hidden="true" className="h-6 w-6" />
            </span>
            <div className="mt-6">
              <SectionHeading
                description="Inisiatif lingkungan warga yang memadukan kebun TOGA, pemetaan kampung, pengelolaan lingkungan, dan edukasi pemanfaatan tradisional."
                eyebrow="Tentang Kampung"
                title="Tumbuh sehat bersama warga"
                tone="dark"
              />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/tentang">Baca Profil Kampung</LinkButton>
              <LinkButton className="border-white/25 bg-white/10 !text-white hover:bg-white hover:!text-herbal-deep" href="/tim" variant="secondary">
                Kenali Tim KKN
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid h-full content-start gap-4">
            <dl className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
              {profilePoints.map((item) => (
                <div className="rounded-[var(--radius-card)] border border-herbal-green/10 bg-white p-4 shadow-sm sm:p-5" key={item.label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-herbal-brown">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-sm font-semibold leading-6 text-herbal-ink min-[360px]:text-xs sm:text-sm">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="rounded-[var(--radius-card)] border border-herbal-green/10 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-herbal-brown">
                Kolaborasi Program
              </h3>
              <p className="mt-2 text-sm leading-6 text-herbal-muted">
                KKN Universitas Hasanuddin bersama Pemerintah Kota Makassar.
              </p>
              <PartnerLogos className="mt-4" singleRow />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
