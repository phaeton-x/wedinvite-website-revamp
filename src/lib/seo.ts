/* The live host: wedinvite.com 301-redirects here, so canonicals must use www. */
export const SITE = "https://www.wedinvite.com";

export const PUBLISHER = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Matrimony.com Limited",
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
};

/** JSON-LD for a <script> tag; "<" is escaped so no text can close the tag early. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Adds the brand unless the title would then run past what search results show (~60). */
export function withBrand(title: string, brand = "WedInvite") {
  const full = `${title} | ${brand}`;
  return full.length <= 62 ? full : title;
}

/**
 * Title, description and canonical for a page. Share-card tags (og:*, twitter:*)
 * are left out on purpose: the platform head injector replaces them on every
 * HTML response, using the page title and /og.jpg.
 */
export function pageHead({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    meta: [{ title }, { name: "description", content: description }],
    links: [{ rel: "canonical", href: `${SITE}${path}` }],
  };
}
