import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  label: string;
  variant?: "plant" | "recipe" | "product" | "activity" | "map";
  className?: string;
};

export function ImagePlaceholder({ label, variant = "plant", className }: ImagePlaceholderProps) {
  const accessibleLabel = label
    .replace(/gambar sementara|ilustrasi placeholder|placeholder|sementara/gi, "")
    .replace(/\s+/g, " ").trim() || "Media pendamping";

  return (
    <div
      aria-description="Gambar tidak tersedia"
      aria-label={accessibleLabel}
      className={cn("image-placeholder flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-lg border border-herbal-green/15 bg-herbal-mist p-4 text-herbal-muted", className)}
      data-image-fallback
      data-placeholder-variant={variant}
      role="img"
    >
      <ImageOff aria-hidden="true" className="h-4.5 w-4.5" />
      <span aria-hidden="true" className="text-center text-sm leading-6">Gambar tidak tersedia</span>
    </div>
  );
}
