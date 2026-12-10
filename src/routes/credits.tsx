import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { PlayBadge } from "@/components/site/play-badge";
import { PLAY_URL } from "@/lib/site";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: "WedInvite credits and pricing | WedInvite by Matrimony.com" },
      {
        name: "description",
        content:
          "Your first 100 invitations are free for each celebration. One credit equals one invitation. Buy credit packs in the WedInvite app.",
      },
    ],
  }),
  component: CreditsPage,
});

function CreditsPage() {
  return (
    <PageShell>
      <p className="text-sm text-muted">Pricing</p>
      <h1 className="mt-2 font-display text-4xl font-medium">
        How WedInvite credits work
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Start free. Add credits when you need them.
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          Your first 100 invitations are free for each celebration
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Every new celebration starts with 100 free invitations. Free
          invitations are used before paid credits.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          One credit equals one invitation
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Each household WhatsApp invitation uses one credit.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">Credit packs</h2>
        <ul className="mt-3 space-y-2 text-muted">
          <li>₹249 for 200 credits</li>
          <li>₹499 for 500 credits</li>
          <li>₹999 for 1,200 credits</li>
        </ul>
        <p className="mt-3 text-sm text-muted">
          Buy credit packs in the app. Credits belong to that celebration.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">FAQ</h2>
        <div className="mt-4 space-y-4">
          <div>
            <p className="font-medium">Is there a guest cap?</p>
            <p className="mt-1 text-muted">
              The free allowance is 100 invitations per celebration. Add credit
              packs when you need more invitations.
            </p>
          </div>
          <div>
            <p className="font-medium">Do guests need the app?</p>
            <p className="mt-1 text-muted">
              No. Guests open a personal invitation page with one tap.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <a
          href={PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-maroon px-5 py-3.5 font-medium text-paper hover:bg-maroon-deep"
        >
          Get it on Google Play
        </a>
        <PlayBadge />
      </div>
    </PageShell>
  );
}
