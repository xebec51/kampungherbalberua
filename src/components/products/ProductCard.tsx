import Link from "next/link";
import type { Product } from "@/types";
import { ProductImage } from "@/components/products/ProductImage";
import { PublicCard, PublicCardBody } from "@/components/ui/PublicCard";
import { formatPrice } from "@/lib/formatters";

type ProductCardProps = {
  headingLevel?: "h2" | "h3";
  product: Product;
  priority?: boolean;
};

export function ProductCard({ priority = false, product, headingLevel = "h3" }: ProductCardProps) {
  const Heading = headingLevel;
  return (
    <Link
      aria-label={product.name}
      className="block h-full rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-herbal-brown"
      href={`/produk/${product.slug}`}
    >
      <PublicCard className="transition-colors duration-[160ms] hover:border-herbal-green/25 hover:shadow-none">
        <ProductImage
          className="!rounded-none !border-0 !shadow-none"
          priority={priority}
          product={product}
        />
        <PublicCardBody>
          <Heading className="line-clamp-2 text-base font-medium leading-snug text-herbal-ink transition-colors group-hover/card:text-herbal-green sm:text-lg">
            {product.name}
          </Heading>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-5 text-herbal-muted sm:mt-3 sm:line-clamp-3 sm:text-sm sm:leading-6">
            {product.description}
          </p>
          <p className="mt-auto pt-3 text-sm font-medium text-herbal-brown sm:pt-4 sm:text-sm">
            {formatPrice(product.price, product.unit)}
          </p>
        </PublicCardBody>
      </PublicCard>
    </Link>
  );
}
