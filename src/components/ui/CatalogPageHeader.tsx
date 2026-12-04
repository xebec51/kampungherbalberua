import type { ReactNode } from "react";

type CatalogPageHeaderProps = {
  eyebrow: string;
  filter: ReactNode;
  search?: ReactNode;
  title: string;
};

export function CatalogPageHeader({ eyebrow, filter, search, title }: CatalogPageHeaderProps) {
  return (
    <div className="catalog-page-heading border-b border-herbal-green/15 pb-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-medium text-herbal-brown">{eyebrow}</p>
          <h1 className="font-display mt-2 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-normal leading-tight text-herbal-ink">
            {title}
          </h1>
        </div>
        <div className="shrink-0">{filter}</div>
      </div>
      {search ? <div className="mt-6 max-w-xl">{search}</div> : null}
    </div>
  );
}
