import type { ReactNode } from "react";
import { ArrowRight, Download } from "lucide-react";
import {
  ARROW,
  AppLink,
  BTN,
  CAPS,
  H2,
  MobileBar,
  PRIMARY,
  SiteFooter,
  SiteHeader,
  WRAP,
  d,
} from "@/components/landing/ui";
import { Cover } from "@/components/blog/cover";
import { formatDate, relatedPosts, topicOf } from "@/content/blog";
import type { BlogPost } from "@/content/blog";
import { coverImageUrl, getBlogCover } from "@/content/blog-covers";
import { PUBLISHER, SITE, jsonLd } from "@/lib/seo";

/** Guides live under /blog, tools under /tools; anything else is a top-level page. */
function sectionOf(post: BlogPost) {
  if (post.kind === "tool") return "tool" as const;
  return post.path.startsWith("/blog/") ? ("blog" as const) : ("page" as const);
}

/** BlogPosting + breadcrumbs + FAQPage (from the visible FAQ) for one guide or tool. */
export function articleSchema(post: BlogPost) {
  const url = `${SITE}${post.path}`;
  const section = sectionOf(post);
  const crumbs =
    section === "tool"
      ? [
          ["Home", "/"],
          ["Free tools", "/blog"],
          [post.title, post.path],
        ]
      : section === "page"
        ? [
            ["Home", "/"],
            [post.title, post.path],
          ]
        : [
            ["Home", "/"],
            ["Blog", "/blog"],
            [post.title, post.path],
          ];
  const graph: Record<string, unknown>[] = [
    {
      "@type": section === "blog" ? "BlogPosting" : "Article",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      image: `${SITE}${coverImageUrl(getBlogCover(post.slug))}`,
      datePublished: post.updated,
      dateModified: post.updated,
      inLanguage: "en-IN",
      keywords: [post.keyword, ...post.keywords].filter(Boolean).join(", "),
      author: { "@type": "Organization", name: post.author, url: SITE },
      publisher: PUBLISHER,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: `${SITE}${path}`,
      })),
    },
  ];
  if (post.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function GuideCard({ post, eager = false }: { post: BlogPost; eager?: boolean }) {
  return (
    <a href={post.path} className="group block rounded-[1.5rem]">
      <Cover cover={getBlogCover(post.slug)} eager={eager} className="guide-cover" />
      <p className="mt-4 text-[14px] text-muted">
        {topicOf(post)?.title ?? "Free tool"} · {post.minutes} min read
      </p>
      <h3 className="mt-1.5 font-display text-[1.6rem] leading-[1.08] font-[560] transition-colors duration-150 group-hover:text-maroon">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-[15.5px] leading-snug text-muted">{post.description}</p>
    </a>
  );
}

export function ArticlePage({
  post,
  html,
  children,
}: {
  post: BlogPost & { downloads?: { href: string; label: string }[] };
  html: string;
  children?: ReactNode;
}) {
  const cover = getBlogCover(post.slug);
  const related = relatedPosts(post);
  const section = sectionOf(post);
  const isTool = section === "tool";

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema(post)) }}
      />
      <SiteHeader solid />

      <main id="top">
        <header className="bg-wall">
          <div className={`${WRAP} pt-28 pb-10 sm:pt-32 lg:pt-36 lg:pb-14`}>
            <nav aria-label="Breadcrumb" className="enter text-[15px] text-ink/60" style={d(0)}>
              <a href={section === "page" ? "/" : "/blog"} className="underline decoration-ink/20 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-maroon">
                {section === "tool" ? "Free tools" : section === "page" ? "Home" : "Blog"}
              </a>
              {section === "blog" && topicOf(post) ? (
                <>
                  <span aria-hidden="true" className="mx-2">/</span>
                  <a
                    href={`/blog#${topicOf(post)!.id}`}
                    className="underline decoration-ink/20 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-maroon"
                  >
                    {topicOf(post)!.title}
                  </a>
                </>
              ) : null}
            </nav>
            <h1
              className="enter mt-5 max-w-4xl font-display text-[2.6rem] leading-[0.98] font-[540] tracking-[-0.015em] sm:text-[3.6rem] lg:text-[4.4rem]"
              style={d(80)}
            >
              {post.title}
            </h1>
            <p className="enter mt-6 max-w-2xl text-lg leading-relaxed text-ink/70 sm:text-xl" style={d(180)}>
              {post.description}
            </p>
            <p className="enter mt-6 text-[15px] text-ink/60" style={d(260)}>
              {post.author} · Updated{" "}
              <time dateTime={post.updated}>{formatDate(post.updated)}</time> · {post.minutes} min read
            </p>
          </div>
          <div className={`${WRAP} enter-develop pb-0`} style={d(200)}>
            <Cover cover={cover} eager onWall className="translate-y-10 lg:translate-y-14" />
          </div>
        </header>

        <div className={`${WRAP} grid grid-cols-1 gap-10 pt-20 pb-20 lg:grid-cols-12 lg:gap-16 lg:pt-28 lg:pb-28`}>
          {post.headings.length > 1 ? (
            <aside className="lg:col-span-3">
              <details className="toc group rounded-2xl bg-cream px-5 py-4 lg:hidden">
                <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between font-medium">
                  On this page
                  <ArrowRight className="size-4 rotate-90 text-maroon transition-transform duration-200 group-open:-rotate-90" aria-hidden="true" />
                </summary>
                <TocList post={post} />
              </details>
              <nav aria-label="On this page" className="sticky top-28 hidden lg:block">
                <p className={`${CAPS} text-muted`}>On this page</p>
                <TocList post={post} />
              </nav>
            </aside>
          ) : null}

          <article className={post.headings.length > 1 ? "min-w-0 lg:col-span-8 lg:col-start-5" : "min-w-0 lg:col-span-8 lg:col-start-3"}>
            {post.downloads?.length ? (
              <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {post.downloads.map((file, i) => (
                  <a
                    key={file.href}
                    href={file.href}
                    download
                    className={i === 0 ? PRIMARY : `${BTN} border border-ink/15 bg-paper px-6 pt-3 pb-2.5 text-ink hover:border-maroon/40`}
                  >
                    <Download className="size-4" aria-hidden="true" />
                    {file.label}
                  </a>
                ))}
              </div>
            ) : null}
            {children ? <div className="mb-12">{children}</div> : null}
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
        </div>

        <section className="bg-maroon-deep text-paper">
          <div className={`${WRAP} grid grid-cols-1 gap-8 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24`}>
            <h2 className={`${H2} lg:col-span-7`}>
              Send it on WhatsApp. Let WedInvite line up the follow-ups.
            </h2>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-paper/75">
                One personal invitation for each household, only their events,
                and one live count of replies for each event. Each celebration
                starts with 100 free credits.
              </p>
              <AppLink
                campaign={post.slug}
                medium="seo"
                className={`${BTN} mt-8 bg-paper px-6 pt-3 pb-2.5 text-maroon-deep hover:bg-cream`}
              >
                Start with 100 free credits
                <ArrowRight className={ARROW} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </section>

        {related.length ? (
          <section className="bg-cream">
            <div className={`${WRAP} py-20 lg:py-28`}>
              <div className="flex items-end justify-between gap-6">
                <h2 className="font-display text-[2.2rem] leading-none font-[540] sm:text-[2.8rem]">Read next</h2>
                <a
                  href="/blog"
                  className="shrink-0 py-2 text-[15px] text-muted underline decoration-ink/20 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-maroon"
                >
                  All guides
                </a>
              </div>
              <ul className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {related.map((item) => (
                  <li key={item.slug}>
                    <GuideCard post={item} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>

      <SiteFooter />
      <MobileBar campaign={`${post.slug}-bar`} />
    </div>
  );
}

function TocList({ post }: { post: BlogPost }) {
  return (
    <ol className="mt-3 space-y-0.5 text-[15px] lg:mt-4 lg:border-l lg:border-line">
      {post.headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="block py-2.5 leading-snug text-muted lg:py-1.5 transition-colors duration-150 hover:text-maroon lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-maroon"
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  );
}
