import { BLOG_POSTS } from "./blog";
import type { BlogPost } from "./blog";

type Download = { href: string; label: string };

export type ToolPage = BlogPost & {
  downloads?: Download[];
  widget?: "wording";
  /** Body for tools that have no markdown source. */
  html?: string;
};

const DOWNLOADS: Record<string, Download[]> = {
  "wedding-guest-list-template": [
    { href: "/downloads/wedding-guest-list-template.xlsx", label: "Download for Excel (XLSX)" },
    { href: "/downloads/wedding-guest-list-template.csv", label: "Download as CSV" },
  ],
  "rsvp-tracker-template": [
    { href: "/downloads/rsvp-tracker-template.csv", label: "Download the RSVP tracker (CSV)" },
  ],
};

const GENERATOR_SECTIONS = [
  ["Pick the event", "Mehendi, Haldi, Sangeet, Wedding, Reception or Engagement. The wording should name the function clearly."],
  ["Pick the tone", "Formal for elders, warm for close family, short for friends on WhatsApp."],
  ["Add names, date and venue", "Keep the facts exact. Put maps and long schedules on the invitation page instead of the message."],
  ["Tips for each tone", "Formal: full names and “request the pleasure of your company”. Warm: “we would love you with us”. Short: the function, the date and the link."],
] as const;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const GENERATOR: ToolPage = {
  slug: "wedding-invitation-wording-generator",
  path: "/tools/wedding-invitation-wording-generator",
  kind: "tool",
  title: "Wedding invitation wording generator",
  description:
    "Free wedding invitation wording generator. Pick the function and the tone, add names, date and venue, and copy WhatsApp-ready text.",
  keyword: "wedding invitation wording generator",
  keywords: ["wedding invitation wording", "whatsapp wedding invitation text"],
  updated: "2026-12-02",
  priority: 30,
  pillar: false,
  minutes: 2,
  related: ["wedding-invitation-wording", "wedding-invitation-message", "wedding-invitation-message-for-whatsapp"],
  headings: GENERATOR_SECTIONS.map(([h]) => ({ id: slug(h), text: h })),
  faq: [],
  html: GENERATOR_SECTIONS.map(([h, p]) => `<h2 id="${slug(h)}">${h}</h2>\n<p>${p}</p>`).join("\n"),
  author: "WedInvite team",
  widget: "wording",
};

export const TOOL_PAGES: ToolPage[] = [
  ...BLOG_POSTS.filter((post) => post.kind === "tool").map((post) => ({
    ...post,
    downloads: DOWNLOADS[post.slug],
  })),
  GENERATOR,
];

export function getTool(slug: string) {
  return TOOL_PAGES.find((tool) => tool.slug === slug);
}
