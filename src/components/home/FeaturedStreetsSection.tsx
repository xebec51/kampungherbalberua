import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublishedStreets } from "@/lib/data/streets";

export async function FeaturedStreetsSection() {
  const streets = await getPublishedStreets();
  if (!streets.length) return null;
  // Digestia introduces the kampung in the hero; the gallery shows other documentation.
  const featured = streets.filter(street => street.slug !== "digestia").slice(0, 4);
  return <section className="home-section home-streets"><Container>
    <div className="home-heading-row"><SectionHeading eyebrow="Jalan tematik" title="Nama jalan, cerita tanaman" description="Jelajahi papan jalan asli dan tanaman yang tercatat pada zona masing-masing." /><LinkButton href="/jalan" variant="ghost">Lihat semua jalan <ArrowRight aria-hidden="true" className="size-5" /></LinkButton></div>
    <p className="mt-6 text-sm text-herbal-muted md:hidden" id="street-gallery-help">Geser dokumentasi atau gunakan tombol arah saat galeri mendapat fokus.</p>
    <div className="home-street-gallery" role="region" aria-label="Dokumentasi jalan tematik" aria-describedby="street-gallery-help" tabIndex={0}>{featured.map((street, index) => <article key={street.slug}>
      <Link aria-label={`Buka detail ${street.streetName}`} href={`/jalan/${street.slug}`}><SafeImage alt={street.imageAlt} className="aspect-[4/3] !rounded-none !border-0" imageClassName="object-contain" fallbackLabel={street.streetName} src={street.imagePath} sizes="(max-width: 767px) 100vw, 55vw" /></Link>
      <div className="home-street-caption"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3><Link href={`/jalan/${street.slug}`}>{street.streetName}</Link></h3><p>{street.description}</p><p className="mt-2">{street.plantCount} entri tanaman</p></div><ArrowRight aria-hidden="true" className="size-5 shrink-0" /></div>
    </article>)}</div><p className="home-source-note">{featured[0]?.attributionText}</p>
  </Container></section>;
}
