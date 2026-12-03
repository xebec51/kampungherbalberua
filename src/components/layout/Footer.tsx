import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { PartnerLogos } from "@/components/ui/PartnerLogos";
import { footerMainNavigation, footerNavigation } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="brand-pattern overflow-hidden bg-herbal-green text-white">
      <Container className="relative grid grid-cols-2 gap-8 py-12 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo tone="solid" />
          <p className="mt-5 max-w-md text-sm leading-6 text-white/78">
            Portal informasi digital Kampung Herbal RT 009/RW 006 Kelurahan
            Berua, Kecamatan Biringkanaya, Kota Makassar.
          </p>
          <div className="mt-6">
            <h2 className="text-sm font-medium text-white">Kolaborasi</h2>
            <PartnerLogos
              className="mt-3"
              compact
              itemClassName="bg-white"
            />
          </div>
        </div>
        <nav aria-label="Navigasi footer utama">
          <h2 className="text-sm font-medium text-white">Menu Utama</h2>
          <ul className="mt-4 grid gap-1 text-sm text-white/85">
            {footerMainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="-mx-3 inline-flex min-h-11 items-center rounded-md px-3 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Navigasi footer tambahan">
          <h2 className="text-sm font-medium text-white">Informasi</h2>
          <ul className="mt-4 grid gap-1 text-sm text-white/85">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="-mx-3 inline-flex min-h-11 items-center rounded-md px-3 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="relative border-t border-white/12">
        <Container className="flex flex-col gap-2 py-4 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>Sumber tanaman dan zona: HerbaCode Kampung Herbal Harmony.</p>
          <p>&copy; {year} Kampung Herbal Harmony Berua.</p>
        </Container>
      </div>
    </footer>
  );
}
