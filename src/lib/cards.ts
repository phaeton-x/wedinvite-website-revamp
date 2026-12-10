/**
 * The WedInvite invitation card designs. Images live in /public/cards/<slug>/:
 * landing.webp (the card as guests first see it), left.webp and right.webp
 * (the two door leaves) and frame.webp (the fixed top and bottom band).
 */
export type CardGroup = "grand" | "painted" | "night" | "minimal";

export type CardDesign = {
  slug: string;
  name: string;
  group: CardGroup;
  /** One line for people and search engines: what the card shows and who it suits. */
  blurb: string;
  /** The card's own page tint, from the template notes. */
  tint: string;
};

export const GROUPS: { id: CardGroup; title: string; intro: string }[] = [
  {
    id: "grand",
    title: "Temple, palace and seaside designs",
    intro:
      "Grand venues painted in morning light: South Indian temples, Rajasthani havelis, lakeside palaces, beach mandaps and chapels.",
  },
  {
    id: "painted",
    title: "Painted venue designs",
    intro:
      "Soft oil-painting scenes for Mehendi gardens, Kerala backwaters, churches, Jain and Sikh ceremonies and lamplit halls.",
  },
  {
    id: "night",
    title: "Night and city designs",
    intro:
      "Dark cards for evening receptions, sangeet nights and city celebrations, lit by lanterns, the moon and fairy lights.",
  },
  {
    id: "minimal",
    title: "Minimal paper designs",
    intro:
      "Quiet paper cards with one motif in gold foil or blind emboss, for couples who want the invitation to feel like stationery.",
  },
];

export const CARDS: CardDesign[] = [
  { slug: "gopuram", name: "Gopuram", group: "grand", tint: "#F7EEE2", blurb: "A South Indian temple wedding invitation: a gopuram at dawn behind carved teak doors with brass rings." },
  { slug: "shikhara-dawn", name: "Shikhara Dawn", group: "grand", tint: "#F6EDE0", blurb: "A North Indian temple wedding card with stone shikharas by the river, behind silver lotus doors." },
  { slug: "lakeside-miniature", name: "Lakeside Miniature", group: "grand", tint: "#F3F2EA", blurb: "A lake palace in the style of a miniature painting, behind mint doors painted with lotuses." },
  { slug: "haveli-courtyard", name: "Haveli Courtyard", group: "grand", tint: "#F8EEE9", blurb: "A Rajasthani haveli courtyard with a fountain, behind indigo doors studded in brass." },
  { slug: "seaside-nikah", name: "Seaside Nikah", group: "grand", tint: "#F8EFE6", blurb: "A nikah invitation with a white pavilion by the sea, behind carved ivory jali doors." },
  { slug: "goa-beach-mandap", name: "Goa Beach Mandap", group: "grand", tint: "#F7F1E8", blurb: "A beach wedding invitation with a draped mandap at sunset, behind white wooden shutters." },
  { slug: "stained-glass", name: "Stained Glass", group: "grand", tint: "#F4F2EE", blurb: "A church wedding card with an aisle under stained glass, behind arched oak doors with iron hinges." },
  { slug: "mehendi-garden", name: "Mehendi Garden", group: "painted", tint: "#F4F3E6", blurb: "A Mehendi ceremony invitation in a garden canopy, behind pale green doors painted with flowers." },
  { slug: "kerala-backwaters", name: "Kerala Backwaters", group: "painted", tint: "#F7F1E4", blurb: "A Kerala wedding card with palms and a houseboat on the backwaters, behind rosewood doors." },
  { slug: "chapel-on-the-hill", name: "Chapel on the Hill", group: "painted", tint: "#F5F2EB", blurb: "A Christian wedding invitation with a hillside chapel and a cypress path, behind white doors." },
  { slug: "kasavu-church", name: "Kasavu Church", group: "painted", tint: "#F8F4EA", blurb: "A Kerala Christian wedding card with a white church among palms, behind ivory doors with gold crosses." },
  { slug: "jain-marble-dawn", name: "Jain Marble Dawn", group: "painted", tint: "#F8F0EE", blurb: "A Jain wedding invitation with a marble temple reflected at dawn, behind carved marble jali doors." },
  { slug: "gurdwara-sarovar", name: "Gurdwara Sarovar", group: "painted", tint: "#F7F2EA", blurb: "An Anand Karaj invitation with a gurdwara on the sarovar, behind brass and silver lotus doors." },
  { slug: "ivory-letterpress", name: "Ivory Letterpress", group: "painted", tint: "#F4EEE4", blurb: "A letterpress-style card with jasmine, a brass bowl and silk, behind a maroon-edged paper gatefold." },
  { slug: "lamplit-mandapam", name: "Lamplit Mandapam", group: "painted", tint: "#F7EFE2", blurb: "A traditional wedding card down a pillared mandapam lit by lamps, behind dark teak temple doors." },
  { slug: "crystal-marigold-hall", name: "Crystal Marigold Hall", group: "painted", tint: "#F7F3EC", blurb: "A reception invitation in a white hall with a crystal chandelier, behind glass-panelled doors." },
  { slug: "nizami-nights", name: "Nizami Nights", group: "night", tint: "#1B1A33", blurb: "A Hyderabadi-style night reception card with a lit palace and pools, behind navy doors in gold filigree." },
  { slug: "moonlit-mehendi", name: "Moonlit Mehendi", group: "night", tint: "#0F1E2A", blurb: "A night Mehendi invitation with a marble pavilion under the full moon, behind crescent-moon doors." },
  { slug: "rooftop-fairy-lights", name: "Rooftop Fairy Lights", group: "night", tint: "#1E2240", blurb: "A city reception card on a rooftop strung with fairy lights, behind tall glass terrace doors." },
  { slug: "city-terrace-glasshouse", name: "City Terrace Glasshouse", group: "night", tint: "#1C2138", blurb: "An evening party invitation with a lit glasshouse on a terrace, behind wrought-iron doors." },
  { slug: "ivory-emboss-gold", name: "Ivory Emboss Gold", group: "minimal", tint: "#F6F1E7", blurb: "A minimal ivory card with a blind-embossed mandala and a gold star, opening as a paper gatefold." },
  { slug: "blush-deckle-sprig", name: "Blush Deckle Sprig", group: "minimal", tint: "#F2DCD5", blurb: "A blush pink card on deckle-edged paper with a gold foil sprig, opening as a paper gatefold." },
  { slug: "emerald-gold-arch", name: "Emerald Gold Arch", group: "minimal", tint: "#0F4636", blurb: "An emerald green card with a gold foil arch and leaf, a fit for a nikah or a garden reception." },
  { slug: "navy-moon-crest", name: "Navy Moon Crest", group: "minimal", tint: "#16223C", blurb: "A navy card with a gold crescent moon in a laurel, opening as a paper gatefold with foil edges." },
  { slug: "sage-linen-leaf", name: "Sage Linen Leaf", group: "minimal", tint: "#BBC6AE", blurb: "A sage green linen card with a gold foil leaf and torn deckle edges, opening as a paper gatefold." },
];

export const cardBySlug = (slug: string) => CARDS.find((c) => c.slug === slug);
