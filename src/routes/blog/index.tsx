import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GuideCard } from "@/components/blog/article";
import { Cover } from "@/components/blog/cover";
import {
  ARROW,
  H2,
  LEAD,
  MobileBar,
  SiteFooter,
  SiteHeader,
  WRAP,
  d,
} from "@/components/landing/ui";
import { GUIDES, TOPICS, getPost } from "@/content/blog";
import type { BlogPost } from "@/content/blog";
import { getBlogCover } from "@/content/blog-covers";
import { TOOL_PAGES } from "@/content/tools";
import { PUBLISHER, SITE, pageHead, jsonLd } from "@/lib/seo";

const TITLE = "Wedding Invitation Guides and Templates | WedInvite Blog";
const DESCRIPTION =
  "Guides for Indian weddings: WhatsApp invitation messages for every function, guest list and RSVP tracking, family roles, and free templates from WedInvite by Matrimony.com.";

const schema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE}/blog#blog`,
  name: "WedInvite Blog",
  url: `${SITE}/blog`,
  description: DESCRIPTION,
  inLanguage: "en-IN",
  publisher: PUBLISHER,
  blogPost: GUIDES.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `${SITE}${post.path}`,
    dateModified: post.updated,
  })),
};

export const Route = createFileRoute("/blog/")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
  component: BlogIndex,
});

function BlogIndex() {
  const featured = GUIDES.filter((post) => post.pillar).slice(0, 3);
  const [lead, ...second] = featured;

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <SiteHeader solid />

      <main id="top">
        <section className="bg-wall">
          <div className={`${WRAP} grid grid-cols-1 gap-8 pt-32 pb-16 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pt-40 lg:pb-20`}>
            <h1
              className="enter font-display text-[3.1rem] leading-[0.94] font-[520] tracking-[-0.018em] sm:text-[4.4rem] lg:col-span-7 lg:text-[5.2rem]"
              style={d(60)}
            >
              Guides for the invitations, the list and the{" "}
              <em className="font-[500] text-maroon italic">replies</em>.
            </h1>
            <p className="enter text-lg leading-relaxed text-ink/70 sm:text-xl lg:col-span-5" style={d(200)}>
              Messages for every function, ways to keep one guest list across
              five events, and free templates. Written by the WedInvite team for
              Indian weddings.
            </p>
          </div>
        </section>

        {lead ? (
          <section className="bg-paper">
            <div className={`${WRAP} grid grid-cols-1 gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-24`}>
              <a href={lead.path} className="group block lg:col-span-7">
                <Cover cover={getBlogCover(lead.slug)} eager className="guide-cover" />
                <p className="mt-5 text-[14px] text-muted">Start here · {lead.minutes} min read</p>
                <h2 className="mt-2 font-display text-[2.3rem] leading-[1.02] font-[540] transition-colors duration-150 group-hover:text-maroon sm:text-[2.9rem]">
                  {lead.title}
                </h2>
                <p className={`${LEAD} mt-3 max-w-xl`}>{lead.description}</p>
              </a>
              <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-8">
                {second.map((post) => (
                  <li key={post.slug}>
                    <GuideCard post={post} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <nav aria-label="Topics" className="sticky top-[4.5rem] z-30 border-y border-line bg-paper/85 backdrop-blur-xl">
          <div className={`${WRAP} flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]`}>
            {[...TOPICS.map((t) => [t.id, t.title] as const), ["tools", "Free tools"] as const].map(([id, title]) => (
              <a
                key={id}
                href={`#${id}`}
                className="shrink-0 rounded-full px-4 pt-2.5 pb-2 text-[15px] text-ink/70 transition-colors duration-150 hover:bg-cream hover:text-ink"
              >
                {title}
              </a>
            ))}
          </div>
        </nav>

        {TOPICS.map((topic, i) => {
          const posts = topic.slugs.map((slug) => getPost(slug)).filter((p): p is BlogPost => !!p);
          return (
            <section key={topic.id} id={topic.id} className={`scroll-mt-32 ${i % 2 ? "bg-paper" : "bg-cream"}`}>
              <div className={`${WRAP} py-20 lg:py-28`}>
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
                  <h2 className={`${H2} lg:col-span-7`}>{topic.title}</h2>
                  <p className={`${LEAD} max-w-md lg:col-span-5`}>{topic.intro}</p>
                </div>
                <ul className="mt-12 border-t border-ink/10 lg:mt-14">
                  {posts.map((post) => (
                    <li key={post.slug} className="border-b border-ink/10">
                      <GuideRow post={post} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        <section id="tools" className={`scroll-mt-32 ${TOPICS.length % 2 ? "bg-paper" : "bg-cream"}`}>
          <div className={`${WRAP} py-20 lg:py-28`}>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
              <h2 className={`${H2} lg:col-span-7`}>Free tools and templates</h2>
              <p className={`${LEAD} max-w-md lg:col-span-5`}>
                A guest list and an RSVP tracker you can open in Excel or Google
                Sheets, and a generator for invitation wording.
              </p>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
              {TOOL_PAGES.map((tool) => (
                <li key={tool.slug}>
                  <GuideCard post={tool} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}

function GuideRow({ post }: { post: BlogPost }) {
  return (
    <a href={post.path} className="group grid grid-cols-[4.5rem_1fr] items-center gap-4 py-5 sm:grid-cols-[5.5rem_1fr_auto] sm:gap-6">
      <Cover cover={getBlogCover(post.slug)} thumb />
      <span className="min-w-0">
        <span className="block font-display text-[1.45rem] leading-[1.1] font-[560] transition-colors duration-150 group-hover:text-maroon sm:text-[1.7rem]">
          {post.title}
        </span>
        <span className="mt-1 line-clamp-2 block text-[15px] leading-snug text-muted">{post.description}</span>
      </span>
      <span className="hidden items-center gap-2 text-[14px] whitespace-nowrap text-muted sm:flex">
        {post.minutes} min read
        <ArrowRight className={`${ARROW} text-maroon`} aria-hidden="true" />
      </span>
    </a>
  );
}
