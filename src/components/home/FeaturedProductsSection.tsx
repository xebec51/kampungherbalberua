import { Reveal } from "@/components/motion/Reveal";
import { HomeCardRail } from "@/components/home/HomeCardRail";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProducts } from "@/lib/data/products";

export async function FeaturedProductsSection() {
  const featuredProducts = await getFeaturedProducts();

  if (featuredProducts.length === 0) {
    return null;
  }

  const products = featuredProducts.slice(0, 4);

  return (
    <section className="home-section bg-gradient-to-b from-white via-herbal-cream to-white py-12 sm:py-16 lg:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              description="Cuplikan produk warga yang dapat dipesan langsung melalui WhatsApp."
              eyebrow="Produk Warga"
              title="Produk Kampung Herbal"
            />
            <LinkButton className="w-full sm:w-auto" href="/produk" variant="secondary">
              Lihat Katalog Produk
            </LinkButton>
          </div>
        </Reveal>
        <HomeCardRail
          ariaLabel="Carousel produk pilihan warga"
          className="mt-8"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </HomeCardRail>
      </Container>
    </section>
  );
}
