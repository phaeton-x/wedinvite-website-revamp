import { BLOG_POSTS } from "./blog.generated";
import type { BlogPost } from "./blog.generated";

export type { BlogFaq, BlogHeading, BlogPost } from "./blog.generated";
export { BLOG_POSTS };

export const GUIDES = BLOG_POSTS.filter((post) => post.kind === "blog");

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Article bodies live in their own chunk so list pages and the home page stay light. */
export async function loadPostHtml(slug: string) {
  const { BLOG_HTML } = await import("./blog-html.generated");
  return BLOG_HTML[slug] ?? "";
}

export type Topic = { id: string; title: string; intro: string; slugs: string[] };

/* Every guide sits in exactly one topic on the blog index. */
export const TOPICS: Topic[] = [
  {
    id: "messages",
    title: "Invitation messages and wording",
    intro: "Copy-ready text for every function, in the tone that suits each guest.",
    slugs: [
      "wedding-invitation-message",
      "wedding-invitation-message-for-whatsapp",
      "wedding-invitation-wording",
      "shaadi-card",
      "haldi-invitation",
      "mehendi-invitation",
      "sangeet-invitation",
      "reception-invitation",
      "roka-invitation",
    ],
  },
  {
    id: "guests",
    title: "Guest list and RSVPs",
    intro: "Who to invite to which function, how to collect replies, and how the family can help.",
    slugs: [
      "how-to-manage-wedding-guest-list",
      "wedding-rsvp-messages",
      "how-to-invite-guests-to-wedding",
      "invite-some-guests-to-some-functions",
      "family-help-wedding-guest-list",
      "bride-side-groom-side-guest-list",
      "when-to-send-wedding-invitations",
      "are-whatsapp-wedding-invitations-acceptable",
    ],
  },
  {
    id: "planning",
    title: "Planning and apps",
    intro: "Checklists, app comparisons and how WedInvite credits work.",
    slugs: [
      "whatsapp-wedding-invitation",
      "wedding-invitation-apps-india",
      "wedding-planner-app",
      "indian-wedding-checklist",
      "wedinvite-vs-ootsav-wedence-weddingkart",
      "wedinvite-credits-explained",
    ],
  },
];

export function topicOf(post: BlogPost) {
  return TOPICS.find((topic) => topic.slugs.includes(post.slug));
}

/** The post's own related links first, then neighbours from the same topic. */
export function relatedPosts(post: BlogPost, count = 3) {
  const picked: BlogPost[] = [];
  const add = (p: BlogPost | undefined) => {
    if (p && p.slug !== post.slug && !picked.some((x) => x.slug === p.slug)) picked.push(p);
  };
  post.related.forEach((slug) => add(getPost(slug)));
  topicOf(post)?.slugs.forEach((slug) => add(getPost(slug)));
  GUIDES.forEach(add);
  return picked.slice(0, count);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-02" → "2 Dec 2026", the same on the server and in the browser. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
