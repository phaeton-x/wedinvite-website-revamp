import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BlogProse } from "@/components/blog/prose";
import { PageShell } from "@/components/site/page-shell";
import { getPost, PUBLISHED_POSTS } from "@/content/blog";
import { PLAY_URL } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post || !post.published || post.kind !== "blog") throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} | WedInvite by Matrimony.com`
          : "Blog | WedInvite by Matrimony.com",
      },
      {
        name: "description",
        content: loaderData?.description ?? "",
      },
    ],
  }),
  component: BlogPostPage,
});

function BlogPostPage() {
  const post = Route.useLoaderData();
  const related = PUBLISHED_POSTS.filter((item) =>
    post.related.includes(item.slug),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    dateModified: post.updated,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "WedInvite by Matrimony.com",
    },
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="text-sm text-muted">
        <Link to="/blog" className="hover:text-ink">
          Blog
        </Link>
        {" / "}
        <span>Guide</span>
      </p>
      <h1 className="mt-3 font-display text-4xl font-medium">{post.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        {post.description}
      </p>
      <p className="mt-3 text-sm text-muted">
        By {post.author} · Updated {post.updated}
      </p>

      {post.headings.length > 0 ? (
        <nav className="mt-8 rounded-xl border border-line bg-cream p-4 text-sm">
          <p className="font-medium">On this page</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted">
            {post.headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="hover:text-ink">
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      <BlogProse html={post.html} />

      <div className="mt-12 rounded-xl border border-line p-5">
        <p className="font-medium">Send invitations with WedInvite</p>
        <p className="mt-2 text-sm text-muted">
          Your first 100 invitations are free for each celebration.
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

      {related.length > 0 ? (
        <div className="mt-12">
          <h2 className="font-display text-xl font-medium">Related</h2>
          <ul className="mt-3 space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: item.slug }}
                  className="text-maroon hover:underline"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </PageShell>
  );
}
