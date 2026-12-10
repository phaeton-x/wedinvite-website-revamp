import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { PUBLISHED_POSTS } from "@/content/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog | WedInvite by Matrimony.com" },
      {
        name: "description",
        content:
          "Guides on WhatsApp wedding invitations, Indian wedding guest lists, RSVP tracking and free templates from WedInvite by Matrimony.com.",
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const pillars = PUBLISHED_POSTS.filter((post) => post.pillar);
  const rest = PUBLISHED_POSTS.filter((post) => !post.pillar);

  return (
    <PageShell wide>
      <p className="text-sm text-muted">Blog</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl font-medium">
        Guides for Indian wedding invitations, guest lists and RSVPs
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Practical pages from the WedInvite team. No invented stats — only
        process you can use with a sheet or the app.
      </p>

      <h2 className="mt-14 font-display text-2xl font-medium">Start here</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {pillars.map((post) => (
          <li key={post.slug} className="border-t border-line pt-4">
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group block"
            >
              <h3 className="font-display text-xl font-medium group-hover:text-maroon">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-16 font-display text-2xl font-medium">More guides</h2>
      <ul className="mt-6 divide-y divide-line border-t border-line">
        {rest.map((post) => (
          <li key={post.slug} className="py-4">
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <span className="font-medium hover:text-maroon">{post.title}</span>
              <span className="shrink-0 text-sm text-muted">
                Updated {post.updated}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
