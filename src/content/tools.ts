import { TOOL_MARKDOWN_POSTS } from "@/content/blog";

export type ToolPage = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  sections: { h2: string; body: string[] }[];
  downloadHref?: string;
  downloadLabel?: string;
  relatedBlog?: string;
  html?: string;
  headings?: { id: string; text: string }[];
};

const MARKDOWN_TOOLS: ToolPage[] = TOOL_MARKDOWN_POSTS.map((post) => ({
  slug: post.slug,
  title: post.title,
  description: post.description,
  keyword: post.keyword,
  sections: post.headings.map((heading) => ({
    h2: heading.text,
    body: [],
  })),
  headings: post.headings,
  html: post.html,
  downloadHref:
    post.slug === "wedding-guest-list-template"
      ? "/downloads/wedding-guest-list-template.csv"
      : post.slug === "rsvp-tracker-template"
        ? "/downloads/rsvp-tracker-template.csv"
        : undefined,
  downloadLabel:
    post.slug === "wedding-guest-list-template" ||
    post.slug === "rsvp-tracker-template"
      ? "Download CSV template"
      : undefined,
  relatedBlog: post.related.find((slug) => !slug.includes("template")),
}));

export const TOOL_PAGES: ToolPage[] = [
  ...MARKDOWN_TOOLS,
  {
    slug: "wedding-invitation-wording-generator",
    title: "Wedding invitation wording generator",
    description:
      "Copy WhatsApp-ready wedding invitation wording by event and tone — formal, warm or short.",
    keyword: "wedding invitation wording",
    relatedBlog: "wedding-invitation-wording",
    sections: [
      {
        h2: "Pick the event",
        body: [
          "Mehendi, Haldi, Sangeet, Wedding, Reception or Engagement — wording should name the function clearly.",
        ],
      },
      {
        h2: "Pick the tone",
        body: [
          "Formal for elders, warm for close family, short for WhatsApp friends.",
        ],
      },
      {
        h2: "Add names, date, venue",
        body: [
          "Keep facts accurate. Put maps and long schedules on the linked invitation page when you use WedInvite.",
        ],
      },
      {
        h2: "Copy WhatsApp-ready text",
        body: [
          "Use the generator below to copy a draft. Edit names before you send.",
        ],
      },
      {
        h2: "Tips for each tone",
        body: [
          "Formal: full names and “request the pleasure”. Warm: “we would love you with us”. Short: function + date + link.",
        ],
      },
    ],
  },
];

export function getTool(slug: string) {
  return TOOL_PAGES.find((tool) => tool.slug === slug);
}
