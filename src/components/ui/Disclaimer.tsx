import type { ReactNode } from "react";

type DisclaimerProps = {
  children: ReactNode;
};

export function Disclaimer({ children }: DisclaimerProps) {
  return (
    <aside className="border-l-2 border-herbal-brown/60 bg-herbal-mist px-5 py-4 text-base leading-7 text-herbal-muted">
      <strong className="block text-herbal-ink">Catatan kesehatan</strong>
      <div className="mt-1">{children}</div>
    </aside>
  );
}
