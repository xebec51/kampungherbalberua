"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function PublicError({ retry }: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <section className="bg-herbal-cream py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl leading-tight text-herbal-ink sm:text-4xl">Halaman belum dapat dimuat</h1>
        <p className="mt-5 max-w-prose text-base leading-7 text-herbal-muted" role="alert">
          Terjadi kendala saat memuat informasi. Coba lagi atau kembali ke beranda.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="min-h-12 rounded-lg bg-herbal-green px-5 py-3 text-base font-medium text-white hover:bg-herbal-deep" onClick={retry} type="button">Coba lagi</button>
          <Link className="inline-flex min-h-12 items-center rounded-lg border border-herbal-green/35 px-5 py-3 text-base text-herbal-green hover:bg-herbal-soft" href="/">Kembali ke beranda</Link>
        </div>
      </Container>
    </section>
  );
}
