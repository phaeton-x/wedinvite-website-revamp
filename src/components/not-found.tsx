import { ArrowRight } from "lucide-react";
import { ARROW, PRIMARY, SECONDARY, SiteFooter, SiteHeader, WRAP } from "@/components/landing/ui";

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-wall text-ink">
      <SiteHeader solid />
      <main id="top" className={`${WRAP} flex flex-1 flex-col justify-center pt-36 pb-24`}>
        <h1 className="max-w-2xl font-display text-[3rem] leading-[0.96] font-[520] tracking-[-0.015em] sm:text-[4.4rem]">
          This page is not on the <em className="font-[500] text-maroon italic">guest list</em>.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
          The link may be old or mistyped. The home page, the card designs and
          the guides are all still here.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="/" className={PRIMARY}>
            Go to the home page
            <ArrowRight className={ARROW} aria-hidden="true" />
          </a>
          <a href="/blog" className={SECONDARY}>
            Read the guides
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
