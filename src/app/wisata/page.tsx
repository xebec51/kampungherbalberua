import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Kunjungan Edukasi",
  description: "Informasi kunjungan edukasi Kampung Herbal Berua.",
  path: "/wisata",
});

export default function TourismPage() {
  return (
    <section className="bg-herbal-cream py-12 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading as="h1"
            description="Data kunjungan edukasi yang telah memiliki informasi publik akan ditampilkan di halaman ini."
            eyebrow="Kunjungan Edukasi"
            title="Kunjungan Edukasi Kampung Herbal"
          />
        </Reveal>
        <div className="mt-8 max-w-3xl">
          <EmptyState
            title="Belum ada informasi kunjungan"
            description="Kenali wilayah Kampung Herbal melalui peta dan dokumentasi jalan tematik."
          />
          <LinkButton className="mt-6" href="/peta" variant="secondary">
            Lihat peta kampung
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
