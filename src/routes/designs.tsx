import { useState } from "react";
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CARDS, GROUPS } from "@/lib/cards";
import {
  PillFill,
  ARROW,
  AppLink,
  BTN,
  DoorCard,
  H2,
  LEAD,
  MobileBar,
  PRIMARY,
  SiteFooter,
  SiteHeader,
  WRAP,
  d,
} from "@/components/landing/ui";
import { SITE, pageHead, jsonLd } from "@/lib/seo";

const TITLE = "Wedding Invitation Card Designs for WhatsApp | WedInvite";
const DESCRIPTION =
  "25 digital wedding invitation card designs that open like doors: South Indian temple, Rajasthani haveli, Kerala, church, nikah, gurdwara, Jain, beach, night reception and minimal gold-foil cards. Send on WhatsApp, with RSVP follow-ups and reminders lined up for you.";

/*
 * On a desktop a whole row, cards and names, fits between the sticky bars:
 * the card width follows the window height (cards are 9:20), so short laptop
 * screens get narrower cards with more space between them.
 */
const ROW_FIT = { ["--cw" as string]: "min(18rem, calc((100svh - 13rem) * 0.45))" } as CSSProperties;

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Wedding invitation card designs",
  url: `${SITE}/designs`,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE}/#website` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: CARDS.length,
    itemListElement: CARDS.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "ImageObject",
        name: `${c.name} wedding invitation design`,
        description: c.blurb,
        contentUrl: `${SITE}/cards/${c.slug}/landing.webp`,
        width: 540,
        height: 1200,
      },
    })),
  },
};

export const Route = createFileRoute("/designs")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/designs" }),
  component: DesignsPage,
});

function DesignsPage() {
  const [showCards, setShowCards] = useState(false);
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <SiteHeader solid />

      <main id="top">
        <section className="bg-wall">
          <div className={`${WRAP} grid grid-cols-1 gap-8 pt-32 pb-16 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pt-40 lg:pb-24`}>
            <div className="lg:col-span-7">
              <h1
                className="enter font-display text-[3.1rem] leading-[0.94] font-[520] tracking-[-0.018em] sm:text-[4.4rem] lg:text-[5.4rem]"
                style={d(60)}
              >
                Wedding invitation cards that{" "}
                <em className="font-[500] text-maroon italic">open like doors</em>.
              </h1>
            </div>
            <div className="enter lg:col-span-5" style={d(200)}>
              <p className="text-lg leading-relaxed text-ink/70 sm:text-xl">
                {CARDS.length} digital invitation designs for WhatsApp. Each
                card opens on a pair of doors that suit its venue, then shows
                your names, date and events. Pick one and adjust it for each
                event.
              </p>
              <AppLink campaign="designs-hero" className={`${PRIMARY} mt-8`}>
                Design yours in the app
                <ArrowRight className={ARROW} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </section>

        <nav aria-label="Design styles" className="sticky top-[4.5rem] z-30 border-b border-line bg-paper/85 backdrop-blur-xl">
          <div className={`${WRAP} flex flex-col gap-1.5 py-2 sm:flex-row sm:items-center sm:gap-3`}>
            {/* Phones: the style links get the full width; the toggle sits on its own row below. */}
            <div className="-mx-2 flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] sm:mx-0">
            {GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="shrink-0 rounded-full px-4 pt-2.5 pb-2 text-[15px] text-ink/70 transition-colors duration-150 hover:bg-cream hover:text-ink"
              >
                {g.title.replace(" designs", "")}
              </a>
            ))}
            </div>
            <div role="group" aria-label="Show designs as" className="relative order-first flex shrink-0 self-start rounded-full bg-cream p-1 sm:order-none sm:self-auto">
              <span
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full shadow-[0_6px_14px_-8px_rgba(74,18,28,0.8)] transition-transform duration-300 ease-[var(--ease-out-strong)] ${showCards ? "translate-x-full" : ""}`}
                aria-hidden="true"
              >
                <PillFill at={showCards ? "cards" : "doors"} />
              </span>
              {[
                [false, "Doors"],
                [true, "Cards"],
              ].map(([v, label]) => (
                <button
                  key={String(label)}
                  type="button"
                  aria-pressed={showCards === v}
                  onClick={() => setShowCards(v as boolean)}
                  className={`relative z-10 min-h-11 w-[4.75rem] rounded-full sm:min-h-9 pt-0.5 text-sm font-medium transition-[color,transform] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.96] ${showCards === v ? "text-paper" : "text-muted hover:text-ink"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {GROUPS.map((g, gi) => {
          const cards = CARDS.filter((c) => c.group === g.id);
          return (
            <section
              key={g.id}
              id={g.id}
              className={`scroll-mt-48 sm:scroll-mt-32 ${gi % 2 ? "bg-cream" : "bg-paper"}`}
            >
              <div className={`${WRAP} py-20 lg:py-28`}>
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
                  <h2 className={`${H2} lg:col-span-7`}>{g.title}</h2>
                  <p className={`${LEAD} max-w-md lg:col-span-5`}>{g.intro}</p>
                </div>
                <ul
                  style={ROW_FIT}
                  className={`mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:mt-16 lg:justify-between lg:gap-y-14 ${cards.length % 5 === 0 || cards.length === 9 ? "lg:grid-cols-[repeat(5,minmax(0,var(--cw)))]" : "lg:grid-cols-[repeat(4,minmax(0,var(--cw)))]"}`}
                >
                  {cards.map((card) => (
                    <li key={card.slug}>
                      <DoorCard card={card} open={showCards} />
                      <h3 className="mt-4 font-display text-[1.45rem] leading-tight font-[580]">
                        {card.name}
                      </h3>
                      <p className="mt-1 text-[15px] leading-snug text-muted">{card.blurb}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        <section className="bg-maroon-deep text-paper">
          <div className={`${WRAP} grid grid-cols-1 gap-8 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28`}>
            <div className="lg:col-span-7">
              <h2 className={H2}>
                The card goes out on WhatsApp. The follow-ups are lined up for you.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-paper/75">
                Every guest gets a personal link to the card. WedInvite tracks
                who has not replied and suggests the follow-ups and reminders,
                ready to send with one tap. Replies land in one live count for
                each event.
              </p>
              <AppLink
                campaign="designs-band"
                className={`${BTN} mt-8 bg-paper px-6 pt-3 pb-2.5 text-maroon-deep hover:bg-cream`}
              >
                Start with 100 free credits
                <ArrowRight className={ARROW} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileBar campaign="designs-bar" />
    </div>
  );
}
