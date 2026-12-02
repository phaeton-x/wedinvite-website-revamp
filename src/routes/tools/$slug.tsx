import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BlogProse } from "@/components/blog/prose";
import { PageShell } from "@/components/site/page-shell";
import { WordingGenerator } from "@/components/tools/wording-generator";
import { getPost } from "@/content/blog";
import { getTool, TOOL_PAGES } from "@/content/tools";
import { PLAY_URL } from "@/lib/site";

export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => {
    const tool = getTool(params.slug);
    if (!tool) throw notFound();
    return tool;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} | WedInvite by Matrimony.com`
          : "Tools | WedInvite by Matrimony.com",
      },
      {
        name: "description",
        content: loaderData?.description ?? "",
      },
    ],
  }),
  component: ToolPage,
});

function ToolPage() {
  const tool = Route.useLoaderData();
  const related = tool.relatedBlog ? getPost(tool.relatedBlog) : undefined;
  const toc = tool.headings?.length
    ? tool.headings
    : tool.sections.map((section) => ({
        id: slugify(section.h2),
        text: section.h2,
      }));

  return (
    <PageShell>
      <p className="text-sm text-muted">Free tools</p>
      <h1 className="mt-2 font-display text-4xl font-medium">{tool.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        {tool.description}
      </p>

      {toc.length > 0 ? (
        <nav className="mt-8 rounded-xl border border-line bg-cream p-4 text-sm">
          <p className="font-medium">On this page</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted">
            {toc.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="hover:text-ink">
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      {tool.downloadHref ? (
        <a
          href={tool.downloadHref}
          className="mt-8 inline-flex rounded-lg bg-maroon px-5 py-3.5 font-medium text-paper hover:bg-maroon-deep"
          download
        >
          {tool.downloadLabel ?? "Download"}
        </a>
      ) : null}

      {tool.slug === "wedding-invitation-wording-generator" ? (
        <div className="mt-10">
          <WordingGenerator />
        </div>
      ) : null}

      {tool.html ? (
        <BlogProse html={tool.html} />
      ) : (
        <div className="mt-10 space-y-10">
          {tool.sections.map((section) => (
            <section key={section.h2} id={slugify(section.h2)}>
              <h2 className="font-display text-2xl font-medium">{section.h2}</h2>
              {section.body.map((para) => (
                <p key={para} className="mt-3 leading-relaxed text-muted">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>
      )}

      <div className="mt-12 rounded-xl border border-line p-5">
        <p className="font-medium">Ready to send on WhatsApp?</p>
        <p className="mt-2 text-sm text-muted">
          WedInvite by Matrimony.com — first 100 invitations free per
          celebration.
        </p>
        <a
          href={PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-medium text-maroon hover:underline"
        >
          Get it on Google Play
        </a>
      </div>

      {related && related.kind === "blog" ? (
        <p className="mt-10 text-sm text-muted">
          Related guide:{" "}
          <Link
            to="/blog/$slug"
            params={{ slug: related.slug }}
            className="text-maroon hover:underline"
          >
            {related.title}
          </Link>
        </p>
      ) : null}

      <div className="mt-12">
        <h2 className="font-display text-xl font-medium">Other tools</h2>
        <ul className="mt-3 space-y-2">
          {TOOL_PAGES.filter((item) => item.slug !== tool.slug).map((item) => (
            <li key={item.slug}>
              <Link
                to="/tools/$slug"
                params={{ slug: item.slug }}
                className="text-maroon hover:underline"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
