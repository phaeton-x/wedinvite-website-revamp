# WedInvite design system: "the family wall"

The approved look for the WedInvite website. Keep new pages inside it.

## Idea
The page is the warm plaster wall behind the family in the hero photo. Real
photographs lead; product UI (reply pills, WhatsApp bubbles, counts) sits on top
of them as small paper objects. One accent colour, no gradients on text, no
decorative eyebrows.

## Colour (tokens in `src/styles.css`)
| Token | Hex | Use |
|---|---|---|
| `wall` | `#e4d6c2` | Hero and page-top ground, sampled from the family photo |
| `paper` | `#fbf7f1` | Default section ground, cards |
| `cream` | `#f3ebdf` | Alternate section ground |
| `maroon` | `#6b1d2a` | The single accent: primary buttons, italic emphasis, ticks |
| `maroon-deep` | `#4a121c` | One dark band per page (event counts) |
| `brass` | `#9a7230` | Hairline details only, never text or fills |
| `henna` | `#d6b089` | Closing photo ground |
| `ink` / `muted` / `line` | `#1f1714` / `#66574d` / `#e3d7c6` | Text, secondary text, rules |
| `yes`, `wait`, `no`, `send` | status | RSVP states only |

Sections alternate `paper` and `cream`; at most one `maroon-deep` band per page.

## Type
- **Display:** Cormorant Garamond (variable), weight 500–600, tight leading
  (0.94–0.98), slight negative tracking. Emphasis is *italic maroon*, one phrase
  per heading at most.
- **Small caps labels:** Marcellus SC, 13px, `tracking-[0.14em]` (`CAPS`).
  Use sparingly: column labels, card meta.
- **Body and UI:** Mukta 400/500/600, 17px base. Buttons use `pt-3 pb-2.5` to
  balance Mukta's metrics.
- The invitation templates use the same Cormorant + Marcellus pair, so the site
  and the cards read as one family.

Shared constants live in `src/components/landing/ui.tsx`: `H2`, `LEAD`, `CAPS`,
`PRIMARY`, `SECONDARY`, `WRAP`.

## Layout
- Hero alone on the first screen. Photo bottom-right with the `.wall-photo` mask
  so it melts into the wall; copy top-left.
- Section header pattern: H2 in 7 of 12 columns, lead paragraph in the other 5,
  bottom-aligned.
- Generous vertical rhythm: `py-24` mobile, `py-36` desktop.
- Radii: 1.5–1.75rem for panels, full pills for buttons and chips.

## Motion
- Easing: `--ease-out-strong` `cubic-bezier(0.23,1,0.32,1)`; doors use
  `--ease-in-out-strong`.
- Hero only: copy rises with a short blur, photo develops, reply pills arrive one
  by one. No fade-in-on-scroll elsewhere.
- One "moment" per section at most, played once when it comes into view:
  the reminder sequence, the first door card opening.
- Press feedback `scale(0.97)`; hover effects only on pointer devices.
- Every animation has a `prefers-reduced-motion` fallback.

## Card designs
- 25 templates in `public/cards/<slug>/` (`landing`, `left`, `right`, `frame`
  as WebP). Metadata and SEO copy in `src/lib/cards.ts`.
- `DoorCard` shows the closed doors; hover (pointer) or tap swings them open on
  the landing art.
- `/designs` lists all 25 by group with name and description for search.

## Blog and tools
- Guides are markdown in `content/blog-posts/`. `npm run content:blog` (runs
  before dev and build) writes `src/content/blog.generated.ts` (metadata),
  `src/content/blog-html.generated.ts` (bodies, loaded per page) and
  `public/sitemap.xml`. Never edit the generated files.
- "Image suggestions", "FAQPage schema", "Related reading" and the closing
  Play Store pitch in a draft are not rendered; the FAQ section feeds the
  FAQPage JSON-LD, the pitch's tracked link goes on the CTA band.
- Covers come only from site photos, card designs and app screens
  (`src/content/blog-covers.ts`). Article page: wall header, booklet prose
  (`.blog-prose`), one `maroon-deep` CTA band, "Read next" on cream.

## Copy
Lead with the outcome: no one chases replies by hand. WedInvite tracks who has
not replied and suggests follow-ups and reminders with the right guests picked;
the Host taps Send. They are never sent automatically, so never say they are.
Replies land in one live count per event. Plain, specific sentences;
no "seamless", "effortless" or exclamation marks. Never invent reminder timings.
