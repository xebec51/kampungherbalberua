import Link from "next/link";
import { ArrowRight, HeartPulse, Map, Signpost, Sprout } from "lucide-react";
import { Container } from "@/components/ui/Container";

const quickLinks = [
  { icon: Sprout, title: "Tanaman TOGA", description: "Kenali koleksi tanaman", href: "/tanaman" },
  { icon: HeartPulse, title: "Zona Kesehatan", description: "Edukasi melalui HerbaCode", href: "/zona-kesehatan" },
  { icon: Map, title: "Peta Kampung", description: "Denah dan lokasi kompleks", href: "/peta" },
  { icon: Signpost, title: "Jalan Tematik", description: "Dokumentasi lorong kampung", href: "/jalan" },
];
export function QuickAccessSection() {
  return <section className="home-quick" aria-labelledby="akses-cepat-title"><Container>
    <h2 id="akses-cepat-title">Ke mana Anda ingin menuju?</h2>
    <div className="home-quick-grid">{quickLinks.map(item => <Link className="home-wayfinding" href={item.href} key={item.href}>
      <item.icon aria-hidden="true" className="size-6 shrink-0" /><span className="min-w-0"><strong>{item.title}</strong><span>{item.description}</span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0" />
    </Link>)}</div>
  </Container></section>;
}
