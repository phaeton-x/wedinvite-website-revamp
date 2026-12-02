import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import {
  DeviceFrame,
  GuestListDemo,
  GuestSummaryDemo,
  InvitesDemo,
} from "@/components/product-ui";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { PlayBadge } from "@/components/site/play-badge";
import { BRAND, PLAY_URL } from "@/lib/site";

const POINTS = [
  {
    title: "The guest list is not one list",
    body: "Mehendi, Engagement, Wedding, Reception. The same household is not invited to every function.",
  },
  {
    title: "A chat reply is not a count",
    body: "Someone says yes on WhatsApp. The sheet still says no reply.",
  },
  {
    title: "Three people, three copies",
    body: "The couple, a parent, and a sibling each keep a version. Nobody knows which one was sent.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Build your guest list together",
    body: "Add guests by typing, from an Excel sheet or from your phone contacts. Family you invite as Contributors add their own guests.",
    demo: "guests" as const,
  },
  {
    n: "02",
    title: "Send on WhatsApp",
    body: "Each household gets one personal invitation that lists only their events. Guests open a link — no app, no account.",
    demo: "invites" as const,
  },
  {
    n: "03",
    title: "Track every RSVP",
    body: "See who is attending, who has declined and who has not replied, for each event, as replies arrive.",
    demo: "summary" as const,
  },
];

const ROLES = [
  {
    title: "Host",
    body: "Owns the celebration. Only the Host changes roles or archives it.",
  },
  {
    title: "Co-Host",
    body: "Helps manage guests and send. Cannot change roles or archive.",
  },
  {
    title: "Contributor",
    body: "Adds their own guests, sends to those guests, and sees replies from those guests only.",
  },
];

const WHY = [
  {
    title: "One list. Up to 10 events. Zero confusion.",
    body: "Manage event-wise guest lists and RSVPs, from Mehendi to Reception.",
  },
  {
    title: "WhatsApp invitations that feel personal",
    body: "One invitation per household, listing only the events that household is invited to.",
  },
  {
    title: "Your family helps, you stay in control",
    body: "Invite a Co-Host to help manage guests and send. Contributors add their own guests and see replies from those guests only.",
  },
  {
    title: "Every household gets its own invitation page",
    body: "Guests open it with one tap: no app, no account. They see their events, date, time and venue, add them to their calendar and reply.",
  },
];

const PACKS = [
  { price: "249", count: "200" },
  { price: "499", count: "500" },
  { price: "999", count: "1,200" },
];

function StepDemo({ kind }: { kind: (typeof STEPS)[number]["demo"] }) {
  if (kind === "guests") return <GuestListDemo />;
  if (kind === "invites") return <InvitesDemo />;
  return <GuestSummaryDemo compact />;
}

export function HomePage({ faq }: { faq: { q: string; a: string }[] }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="hero-stage relative overflow-hidden">
        <div className="hero-photo" aria-hidden>
          <img
            src="/images/envelope.jpg"
            alt=""
            className="hero-photo-pan"
            width={1600}
            height={1067}
          />
        </div>
        <div className="hero-veil grain" aria-hidden />
        <SiteHeader />

        <section
          id="top"
          className="relative z-10 mx-auto grid max-w-6xl items-center gap-x-14 gap-y-10 px-5 pt-24 pb-14 lg:grid-cols-[1.2fr_0.8fr] lg:min-h-[calc(100vh-1px)] lg:pt-28 lg:pb-16"
        >
          <div className="text-paper">
            <p className="enter text-sm tracking-wide text-paper/65">
              by Matrimony.com · Built for Indian weddings with many events
            </p>
            <h1 className="enter d1 mt-5 max-w-xl font-display text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl lg:text-[3.15rem]">
              {BRAND}
            </h1>
            <p className="enter d1 mt-4 max-w-xl text-xl leading-snug text-paper/90 sm:text-2xl">
              Send personal wedding invitations on WhatsApp.
            </p>
            <p className="enter d2 mt-5 max-w-md text-lg leading-relaxed text-paper/75">
              Track every RSVP for every event. Keep the whole family in sync.
              Your first 100 invitations are free.
            </p>
            <div className="enter d3 mt-8 flex flex-wrap items-center gap-4">
              <PlayBadge className="-ml-2" />
              <a
                href={PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline"
              >
                Open on Google Play
              </a>
            </div>
            <ul className="enter d4 mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/60">
              <li>Up to 10 events</li>
              <li aria-hidden className="text-paper/30">
                ·
              </li>
              <li>A design for each event</li>
              <li aria-hidden className="text-paper/30">
                ·
              </li>
              <li>Guests need no app</li>
            </ul>
          </div>

          <div className="enter d2 mx-auto w-full max-w-[340px] self-center lg:max-w-[360px]">
            <DeviceFrame>
              <GuestSummaryDemo />
            </DeviceFrame>
          </div>
        </section>
      </div>

      <main>
        <section className="bg-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              A sheet hides the part that matters.
            </h2>
            <ol className="lg:col-span-8">
              {POINTS.map((item) => (
                <li
                  key={item.title}
                  className="border-t border-line py-5 first:border-t-0 first:pt-0"
                >
                  <h3 className="font-display text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-lg leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="section-rule" aria-hidden />

        <section id="work">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-medium sm:text-4xl">
                Three steps, then the list is live.
              </h2>
            </div>
            <ol className="mt-14 grid gap-10 lg:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.n}>
                  <DeviceFrame className="mb-5">
                    <StepDemo kind={step.demo} />
                  </DeviceFrame>
                  <h3 className="font-display text-xl font-medium">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              Why WedInvite
            </h2>
            <div className="lg:col-span-8">
              {WHY.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-line py-5 first:border-t-0 first:pt-0"
                >
                  <h3 className="font-display text-xl font-medium">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="roles">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              The family can help. They do not all get the same control.
            </h2>
            <dl className="lg:col-span-8">
              {ROLES.map((role) => (
                <div
                  key={role.title}
                  className="grid gap-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-8"
                >
                  <dt className="font-display text-xl font-medium">
                    {role.title}
                  </dt>
                  <dd className="max-w-lg leading-relaxed text-muted">
                    {role.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="invitations" className="bg-cream">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-medium">
                Start free. Add credits when you need them.
              </h2>
              <p className="mt-4 max-w-xs leading-relaxed text-muted">
                Every new celebration starts with 100 free invitations. One
                credit equals one invitation. Buy credit packs in the app.
              </p>
              <Link
                to="/credits"
                className="mt-5 inline-block text-sm font-medium text-maroon underline-offset-4 hover:underline"
              >
                How credits work
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-line pt-6 sm:grid-cols-4 lg:col-span-8 lg:border-t-0 lg:pt-0">
              <div className="gold-edge pb-3">
                <p className="font-display text-4xl tabular-nums text-maroon">
                  100
                </p>
                <p className="mt-2 text-sm text-muted">
                  free invitations per celebration
                </p>
              </div>
              {PACKS.map((pack) => (
                <div key={pack.price} className="gold-edge pb-3">
                  <p className="font-display text-4xl tabular-nums">
                    ₹{pack.price}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {pack.count} invitations
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="questions">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-12">
            <h2 className="font-display text-3xl font-medium lg:col-span-4">
              Questions
            </h2>
            <div className="lg:col-span-8">
              {faq.map((item) => (
                <details
                  key={item.q}
                  className="group border-t border-line py-4 first:border-t-0 first:pt-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium">
                    {item.q}
                    <Plus className="size-4 shrink-0 text-muted group-open:hidden" />
                    <Minus className="hidden size-4 shrink-0 text-muted group-open:block" />
                  </summary>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-cream">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-medium">
                Free guest list and RSVP templates
              </h2>
              <p className="mt-2 max-w-lg text-muted">
                Start on a sheet, then move to WedInvite when the family and
                functions get complicated.
              </p>
            </div>
            <Link
              to="/tools/$slug"
              params={{ slug: "wedding-guest-list-template" }}
              className="rounded-md border border-line bg-paper px-5 py-3 font-medium transition-colors hover:border-maroon hover:text-maroon active:scale-[0.97]"
            >
              Browse free tools
            </Link>
          </div>
        </section>

        <section className="bg-maroon text-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:flex-row sm:items-end">
            <div>
              <h2 className="max-w-md font-display text-4xl font-medium">
                The list is ready when the replies start.
              </h2>
              <p className="mt-3 text-paper/70">
                Your first 100 invitations are free for each celebration.
              </p>
            </div>
            <PlayBadge className="-ml-2 brightness-110" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
