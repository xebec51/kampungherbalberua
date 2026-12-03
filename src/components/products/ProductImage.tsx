import type { Product } from "@/types";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  className?: string;
  product: Product;
  priority?: boolean;
  size?: "card" | "detail";
};

export function ProductImage({ className, product, priority = false, size = "card" }: ProductImageProps) {
  return (
    <SafeImage
      alt={`Ilustrasi produk ${product.name}`}
      className={cn(size === "detail" ? "aspect-[4/3]" : "aspect-[16/10]", className)}
      fallbackLabel={`Ilustrasi produk ${product.name}`}
      fallbackVariant="product"
      illustrationLabel="Ilustrasi"
      labelIllustration
      priority={priority}
      sizes={size === "detail" ? "(max-width: 1023px) 100vw, 42rem" : "(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 25vw"}
      src={product.image.trim()}
    />
  );
}
