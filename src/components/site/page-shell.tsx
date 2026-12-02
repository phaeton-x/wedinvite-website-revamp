import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { PlayBadge } from "@/components/site/play-badge";

export function PageShell({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader solid />
      <main
        className={
          wide
            ? "mx-auto max-w-6xl px-5 py-12 sm:py-16"
            : "mx-auto max-w-3xl px-5 py-12 sm:py-16"
        }
      >
        {children}
      </main>
      <aside className="border-t border-line bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center">
          <p className="max-w-md text-muted">
            Add guests, choose their ceremonies, and send every household one
            personal WhatsApp invitation with WedInvite by Matrimony.com.
          </p>
          <PlayBadge className="-ml-2" />
        </div>
      </aside>
      <SiteFooter />
    </div>
  );
}
