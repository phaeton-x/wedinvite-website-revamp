/**
 * Cover art for each guide: the venue painting behind one of the 25 invitation
 * card designs (the card's own background, without the names), cropped wide.
 * Each guide has its own design, matched to the topic where one fits, so the
 * blog reads as a walk through the card collection.
 * Files: public/blog/covers/<design>.webp (1280 × 720) and <design>-640.webp.
 */
export type BlogCover =
  | { type: "photo"; src: string; alt: string; position?: string; small?: string }
  | { type: "card"; slug: string; alt: string }
  | { type: "screen"; src: string; alt: string };

/** The cover for a card design, by its slug in src/lib/cards.ts. */
const venue = (design: string, scene: string): BlogCover => ({
  type: "photo",
  src: `/blog/covers/${design}.webp`,
  small: `/blog/covers/${design}-640.webp`,
  alt: scene,
});

const BY_SLUG: Record<string, BlogCover> = {
  "wedding-invitation-message": venue("ivory-letterpress", "Brass diyas, a jasmine garland and a maroon silk pouch on ivory paper"),
  "wedding-invitation-message-for-whatsapp": venue("lakeside-miniature", "A white lake palace painted in miniature style, a couple at the water's edge"),
  "wedding-invitation-wording": venue("ivory-emboss-gold", "An embossed ivory mandala with a gold star at its centre"),
  "whatsapp-wedding-invitation": venue("gopuram", "A South Indian temple gopuram at sunrise, a couple on the steps of the tank"),
  "shaadi-card": venue("haveli-courtyard", "A Rajasthani haveli courtyard with a fountain and a couple among the roses"),
  "haldi-invitation": venue("shikhara-dawn", "Stone temple shikharas by the river in the morning light"),
  "mehendi-invitation": venue("mehendi-garden", "A Mehendi canopy of yellow and pink drapes in a garden, a couple walking up to it"),
  "sangeet-invitation": venue("nizami-nights", "A lit palace at dusk beyond a long pool lined with lamps"),
  "reception-invitation": venue("rooftop-fairy-lights", "A rooftop reception with fairy lights over the tables and the city behind"),
  "roka-invitation": venue("blush-deckle-sprig", "A gold foil sprig on blush deckle-edged paper"),
  "wedding-invitation-apps-india": venue("city-terrace-glasshouse", "A glasshouse lit for the evening on a city terrace"),
  "wedding-rsvp-messages": venue("emerald-gold-arch", "A gold arch with a leaf motif on emerald card"),
  "how-to-invite-guests-to-wedding": venue("lamplit-mandapam", "A long pillared mandapam lit by brass lamps, a couple walking through"),
  "how-to-manage-wedding-guest-list": venue("crystal-marigold-hall", "A white hall with a crystal chandelier and tall windows"),
  "wedding-guest-list-template": venue("sage-linen-leaf", "A gold leaf branch on sage green linen"),
  "rsvp-tracker-template": venue("navy-moon-crest", "A gold crescent moon in a laurel wreath on navy card"),
  "wedding-planner-app": venue("goa-beach-mandap", "A draped beach mandap at sunset, a couple walking along the sand"),
  "are-whatsapp-wedding-invitations-acceptable": venue("kerala-backwaters", "A tiled house among palms on the Kerala backwaters, a houseboat on the water"),
  "when-to-send-wedding-invitations": venue("chapel-on-the-hill", "A stone chapel among cypress and olive trees, a bride and groom on the path"),
  "invite-some-guests-to-some-functions": venue("moonlit-mehendi", "A white pavilion under a full moon at the end of a lamplit pool"),
  "family-help-wedding-guest-list": venue("kasavu-church", "A white Kerala church with a stone cross, a couple in kasavu outside"),
  "bride-side-groom-side-guest-list": venue("seaside-nikah", "A white pavilion with lanterns by the sea, a couple standing inside"),
  "indian-wedding-checklist": venue("jain-marble-dawn", "A white marble temple at dawn, a couple at the foot of the steps"),
  "wedinvite-vs-ootsav-wedence-weddingkart": venue("stained-glass", "A white church aisle lined with flowers under a stained glass window"),
  "wedinvite-credits-explained": venue("gurdwara-sarovar", "A gurdwara with a golden dome reflected in the sarovar at dawn"),
  "wedding-invitation-wording-generator": venue("ivory-emboss-gold", "An embossed ivory mandala with a gold star at its centre"),
};

const FALLBACK = BY_SLUG["whatsapp-wedding-invitation"];

export function getBlogCover(slug: string): BlogCover {
  return BY_SLUG[slug] ?? FALLBACK;
}

/** A single image URL for structured data. */
export function coverImageUrl(cover: BlogCover) {
  return cover.type === "card" ? `/cards/${cover.slug}/landing.webp` : cover.src;
}
