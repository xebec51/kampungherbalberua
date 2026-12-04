import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export function SuggestionCtaSection() {
  return <section className="home-section home-suggestion"><Container>
    <p className="home-eyebrow">Aspirasi warga</p>
    <div><h2>Bantu lengkapi kebutuhan Kampung Herbal</h2><LinkButton href="/kotak-saran" variant="gold">Buka Kotak Saran <ArrowRight aria-hidden="true" className="size-5 shrink-0" /></LinkButton></div>
    <p>Sampaikan saran, keluhan, atau ide untuk Kampung Herbal Berua. Saran Anda akan ditinjau oleh pengurus RT/RW.</p>
  </Container></section>;
}
