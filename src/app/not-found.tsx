import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <section className="bg-herbal-cream py-16 sm:py-24">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-medium text-herbal-brown">
          Halaman tidak ditemukan
        </p>
        <h1 className="font-display mt-4 text-4xl font-normal leading-tight text-herbal-ink sm:text-5xl">
          Halaman yang dicari tidak ditemukan
        </h1>
        <p className="mt-5 text-base leading-8 text-herbal-muted">
          Alamat halaman mungkin salah ketik atau tautan sudah tidak berlaku.
        </p>
        <div className="mt-8 flex justify-center">
          <LinkButton href="/">Kembali ke Beranda</LinkButton>
        </div>
      </Container>
    </section>
  );
}
