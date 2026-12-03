import Link from "next/link";
import type { Recipe } from "@/types";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import {
  PublicCard,
  PublicCardAction,
  PublicCardBody,
} from "@/components/ui/PublicCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getValidationStatusLabel } from "@/lib/formatters";

type RecipeCardProps = {
  headingLevel?: "h2" | "h3";
  recipe: Recipe;
};

export function RecipeCard({ recipe, headingLevel = "h3" }: RecipeCardProps) {
  const Heading = headingLevel;
  return (
    <PublicCard>
      <ImagePlaceholder
        className="aspect-[16/10] !rounded-none !border-0 !shadow-none"
        label={`Gambar ramuan ${recipe.name}`}
        variant="recipe"
      />
      <PublicCardBody>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="brown">
            {getValidationStatusLabel(recipe.validationStatus)}
          </StatusBadge>
        </div>
        <Heading className="mt-3 line-clamp-2 text-sm font-medium leading-tight text-herbal-ink sm:mt-4 sm:text-lg">
          <Link
            className="transition-colors hover:text-herbal-green"
            href={`/ramuan/${recipe.slug}`}
          >
            {recipe.name}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-5 text-herbal-muted sm:mt-3 sm:line-clamp-3 sm:text-sm sm:leading-6">
          {recipe.shortDescription}
        </p>
        <PublicCardAction href={`/ramuan/${recipe.slug}`}>
          Buka detail ramuan
        </PublicCardAction>
      </PublicCardBody>
    </PublicCard>
  );
}
