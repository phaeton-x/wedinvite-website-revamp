import { CAPS, MobileBar, SiteFooter, SiteHeader, WRAP, d } from "@/components/landing/ui";
import { LEGAL } from "@/content/legal";

const slug = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function withAnchors(html: string) {
  const headings: { id: string; text: string }[] = [];
  const body = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_full, inner: string) => {
    const id = slug(inner);
    headings.push({ id, text: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&rsquo;/g, "’") });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { body, headings };
}

const PAGES = {
  privacy: withAnchors(LEGAL.privacy.html),
  terms: withAnchors(LEGAL.terms.html),
};

function Contents({ headings }: { headings: { id: string; text: string }[] }) {
  return (
    <ol className="mt-3 mb-4 space-y-0.5 border-l border-line text-[15px] leading-snug lg:mt-4 lg:max-h-[calc(100svh-12rem)] lg:overflow-y-auto">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted transition-colors duration-150 hover:border-maroon hover:text-ink"
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function LegalPage({ doc }: { doc: keyof typeof LEGAL }) {
  const { title, updated } = LEGAL[doc];
  const { body, headings } = PAGES[doc];
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader solid />
      <main id="top">
        <section className="bg-wall">
          <div className={`${WRAP} pt-32 pb-14 lg:pt-40 lg:pb-20`}>
            <p className={`enter ${CAPS} text-maroon`} style={d(0)}>
              WedInvite
            </p>
            <h1
              className="enter mt-4 font-display text-[3rem] leading-[0.96] font-[540] tracking-[-0.015em] sm:text-[4rem] lg:text-[4.8rem]"
              style={d(80)}
            >
              {title}
            </h1>
            <p className="enter mt-5 text-[15px] text-muted" style={d(160)}>
              {updated}
            </p>
          </div>
        </section>

        <div className={`${WRAP} grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24`}>
          <aside className="lg:col-span-4">
            <details className="toc group rounded-2xl bg-cream px-5 py-1 lg:hidden">
              <summary className={`${CAPS} flex min-h-12 cursor-pointer list-none items-center justify-between text-ink`}>
                {headings.length} sections
                <span className="text-xl leading-none text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <Contents headings={headings} />
            </details>
            <nav aria-label="Sections" className="hidden lg:sticky lg:top-28 lg:block">
              <p className={`${CAPS} text-muted`}>Sections</p>
              <Contents headings={headings} />
            </nav>
          </aside>
          <article className="min-w-0 lg:col-span-8">
            <div className="blog-prose legal-prose" dangerouslySetInnerHTML={{ __html: body }} />
          </article>
        </div>
      </main>
      <SiteFooter />
      <MobileBar campaign={`${doc}-bar`} />
    </div>
  );
}
