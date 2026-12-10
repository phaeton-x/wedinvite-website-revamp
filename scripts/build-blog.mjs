/**
 * content/blog-posts/*.md → src/content/blog.generated.ts and public/sitemap.xml.
 * Runs before dev and build (see package.json predev / prebuild).
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const SITE = "https://www.wedinvite.com";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const postsDir = join(root, "content", "blog-posts");
const outFile = join(root, "src", "content", "blog.generated.ts");
const htmlFile = join(root, "src", "content", "blog-html.generated.ts");
const sitemapFile = join(root, "public", "sitemap.xml");
const cardsFile = join(root, "src", "lib", "cards.ts");

/* Editorial notes in the drafts that must never reach readers. "Related reading"
   is rendered by the page template from internal_links instead. */
const HIDDEN_SECTIONS = /^(related reading|image suggestions|faqpage schema)/i;
const FAQ_SECTION = /^(frequently asked questions|faqs?)$/i;

marked.setOptions({ gfm: true, breaks: false });

function parseFrontmatter(raw) {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!text.startsWith("---")) return { meta: {}, body: text };
  const end = text.indexOf("\n---", 3);
  if (end === -1) return { meta: {}, body: text };
  const meta = {};
  for (const line of text.slice(3, end).trim().split("\n")) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    let value = m[2].trim();
    if (/^(".*"|'.*')$/.test(value)) value = value.slice(1, -1);
    if (value.startsWith("[") && value.endsWith("]")) {
      try {
        meta[m[1]] = JSON.parse(value);
      } catch {
        meta[m[1]] = value
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""))
          .filter(Boolean);
      }
      continue;
    }
    meta[m[1]] = value;
  }
  return { meta, body: text.slice(end + 4).replace(/^\n/, "") };
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Markdown inline → plain text, for JSON-LD and reading time. */
function plain(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Split the body into sections at each H2 so whole sections can be dropped or read. */
function splitSections(body) {
  const lines = body.split("\n");
  const sections = [{ title: null, lines: [] }];
  let fenced = false;
  for (const line of lines) {
    if (/^```/.test(line)) fenced = !fenced;
    const h2 = !fenced && line.match(/^##\s+(.+?)\s*$/);
    if (h2) sections.push({ title: h2[1], lines: [line] });
    else sections[sections.length - 1].lines.push(line);
  }
  return sections;
}

function extractFaq(section) {
  const faq = [];
  let current = null;
  for (const line of section.lines.slice(1)) {
    const q = line.match(/^###\s+(.+?)\s*$/);
    if (q) {
      if (current) faq.push(current);
      current = { q: plain(q[1]), a: "" };
    } else if (current && line.trim()) {
      current.a = `${current.a} ${plain(line)}`.trim();
    }
  }
  if (current) faq.push(current);
  return faq.filter((item) => item.q && item.a);
}

/* Store links go through /app so every download is tagged with the guide it came from. */
function prepareMarkdown(body, slug) {
  const app = (store) => `/app?c=${encodeURIComponent(slug)}&m=seo&s=${store}`;
  return body
    .replace(/\{\{APP_STORE_URL\}\}/g, app("ios"))
    .replace(/https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.matrimony\.wedinvite[^)\s"]*/g, app("android"));
}

function finishHtml(html) {
  return html
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_full, inner) => `<h2 id="${slugify(inner)}">${inner}</h2>`)
    .replace(
      /<a href="(https?:\/\/[^"]+)"/g,
      (_full, href) => `<a href="${href}" target="_blank" rel="noopener noreferrer"`,
    )
    .replace(/<table>/g, '<div class="blog-table"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

const files = readdirSync(postsDir)
  .filter((f) => f.endsWith(".md") && f !== "index.md")
  .sort();

const posts = [];
for (const file of files) {
  const { meta, body } = parseFrontmatter(readFileSync(join(postsDir, file), "utf8"));
  if (!meta.slug) {
    console.warn(`skip ${file}: no slug`);
    continue;
  }

  const sections = splitSections(prepareMarkdown(body, meta.slug));
  const faqSection = sections.find((s) => s.title && FAQ_SECTION.test(s.title));
  /* The closing app pitch is replaced by the page's own CTA band. */
  const isPitch = (s) => s.title && s.lines.some((l) => /^>.*\/app\?c=/.test(l));
  const visible = sections.filter((s) => !(s.title && HIDDEN_SECTIONS.test(s.title)) && !isPitch(s));
  const markdown = visible
    .map((s) => s.lines.join("\n"))
    .join("\n")
    // The page template renders the title as the H1.
    .replace(/^\s*#\s+.+\n+/, "");

  const path = String(meta.url || `/blog/${meta.slug}`);
  const priority = Number(meta.priority || 99);
  const words = plain(markdown).split(" ").length;

  posts.push({
    slug: meta.slug,
    path,
    kind: path.startsWith("/tools/") ? "tool" : "blog",
    title: meta.title || meta.og_title || meta.slug,
    description: meta.meta_description || meta.og_description || "",
    keyword: meta.primary_keyword || "",
    keywords: Array.isArray(meta.secondary_keywords) ? meta.secondary_keywords : [],
    updated: meta.last_updated || "2026-12-02",
    priority,
    pillar: priority <= 6,
    minutes: Math.max(2, Math.round(words / 220)),
    related: Array.isArray(meta.internal_links) ? meta.internal_links : [],
    headings: visible
      .filter((s) => s.title)
      .map((s) => ({ id: slugify(marked.parseInline(s.title)), text: plain(s.title) })),
    faq: faqSection ? extractFaq(faqSection) : [],
    html: finishHtml(marked.parse(markdown, { async: false })),
    author: meta.author || "WedInvite team",
  });
}

posts.sort((a, b) => a.priority - b.priority);

/* ---- TypeScript modules: metadata for lists, article HTML loaded per page ---- */
const htmlBySlug = Object.fromEntries(posts.map((p) => [p.slug, p.html]));
const meta = posts.map(({ html: _html, ...rest }) => rest);
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(
  htmlFile,
  `/* Generated by scripts/build-blog.mjs from content/blog-posts. Do not edit by hand. */
export const BLOG_HTML: Record<string, string> = ${JSON.stringify(htmlBySlug, null, 2)};
`,
  "utf8",
);
writeFileSync(
  outFile,
  `/* Generated by scripts/build-blog.mjs from content/blog-posts. Do not edit by hand. */
export type BlogHeading = { id: string; text: string };
export type BlogFaq = { q: string; a: string };

export type BlogPost = {
  slug: string;
  /** Public URL path: /blog/<slug>, /tools/<slug> or a top-level landing page. */
  path: string;
  kind: "blog" | "tool";
  title: string;
  description: string;
  keyword: string;
  keywords: string[];
  updated: string;
  priority: number;
  pillar: boolean;
  minutes: number;
  related: string[];
  headings: BlogHeading[];
  faq: BlogFaq[];
  author: string;
};

export const BLOG_POSTS: BlogPost[] = ${JSON.stringify(meta, null, 2)};
`,
  "utf8",
);

/* ---- sitemap.xml ---- */
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cards = [...readFileSync(cardsFile, "utf8").matchAll(/slug:\s*"([^"]+)",\s*name:\s*"([^"]+)"/g)].map(
  (m) => ({ slug: m[1], name: m[2] }),
);
const newest = posts.reduce((max, p) => (p.updated > max ? p.updated : max), "");

const urls = [
  { loc: "/", priority: "1.0", changefreq: "monthly" },
  {
    loc: "/designs",
    priority: "0.8",
    changefreq: "monthly",
    images: cards.map((c) => ({
      loc: `/cards/${c.slug}/landing.webp`,
      title: `${c.name} wedding invitation design`,
    })),
  },
  { loc: "/blog", priority: "0.8", changefreq: "weekly", lastmod: newest },
  ...posts.map((p) => ({
    loc: p.path,
    priority: p.pillar || p.kind === "tool" ? "0.7" : "0.6",
    changefreq: "monthly",
    lastmod: p.updated,
  })),
  {
    loc: "/tools/wedding-invitation-wording-generator",
    priority: "0.6",
    changefreq: "monthly",
  },
  { loc: "/privacy-policy", priority: "0.2", changefreq: "yearly" },
  { loc: "/terms-and-conditions", priority: "0.2", changefreq: "yearly" },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map((u) =>
    [
      "  <url>",
      `    <loc>${SITE}${u.loc}</loc>`,
      u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>` : "",
      `    <changefreq>${u.changefreq}</changefreq>`,
      `    <priority>${u.priority}</priority>`,
      ...(u.images ?? []).map(
        (img) =>
          `    <image:image>\n      <image:loc>${SITE}${img.loc}</image:loc>\n      <image:title>${esc(img.title)}</image:title>\n    </image:image>`,
      ),
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  )
  .join("\n")}
</urlset>
`;
writeFileSync(sitemapFile, sitemap, "utf8");

console.log(
  `blog: ${posts.length} pages (${posts.filter((p) => p.kind === "blog").length} guides, ${posts.filter((p) => p.kind === "tool").length} tools), sitemap: ${urls.length} URLs`,
);
