import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { PlayBadge } from "@/components/site/play-badge";
import {
  COMPANY,
  COMPANY_URL,
  PLAY_URL,
  SUPPORT_EMAIL,
} from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About WedInvite by Matrimony.com" },
      {
        name: "description",
        content:
          "WedInvite by Matrimony.com is an app for Indian weddings with many events — guest list, WhatsApp invitations and per-event RSVPs.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WedInvite by Matrimony.com",
    url: "https://www.wedinvite.com/",
    parentOrganization: {
      "@type": "Organization",
      name: COMPANY,
      url: COMPANY_URL,
    },
    email: SUPPORT_EMAIL,
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <p className="text-sm text-muted">About</p>
      <h1 className="mt-2 font-display text-4xl font-medium">
        About WedInvite by Matrimony.com
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        WedInvite by Matrimony.com is an app for Indian weddings with many
        events. Add your guests once, choose which ceremonies each guest is
        invited to, send every household one personal invitation on WhatsApp,
        and see who is coming to each event.
      </p>

      <h2 className="mt-12 font-display text-2xl font-medium">Why we built it</h2>
      <p className="mt-3 leading-relaxed text-muted">
        Indian weddings are not one evening. Families juggle multiple functions,
        shared guest lists and replies scattered across WhatsApp. WedInvite
        keeps the guest list, invitations and RSVPs in one place so the host
        stays in control while family can still help.
      </p>

      <h2 className="mt-12 font-display text-2xl font-medium">What you can do</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
        <li>Build one guest list with up to 10 events</li>
        <li>Invite Co-Hosts and Contributors with clear roles</li>
        <li>Send household WhatsApp invitations for only their events</li>
        <li>Track RSVPs per function as replies arrive</li>
        <li>Start with 100 free invitations per celebration</li>
      </ul>

      <h2 className="mt-12 font-display text-2xl font-medium">Who we are</h2>
      <p className="mt-3 leading-relaxed text-muted">
        WedInvite is a product of{" "}
        <a
          href={COMPANY_URL}
          className="text-maroon underline-offset-2 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {COMPANY}
        </a>
        , the company behind BharatMatrimony and other matrimony brands.
      </p>

      <h2 className="mt-12 font-display text-2xl font-medium">Get the app</h2>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-maroon px-4 py-3 font-medium text-paper hover:bg-maroon-deep"
        >
          Get it on Google Play
        </a>
        <PlayBadge />
      </div>

      <h2 className="mt-12 font-display text-2xl font-medium">Contact</h2>
      <p className="mt-3 text-muted">
        Support:{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="text-maroon underline-offset-2 hover:underline"
        >
          {SUPPORT_EMAIL}
        </a>
      </p>
      <p className="mt-6 text-sm text-muted">
        <Link to="/privacy-policy" className="hover:text-ink">
          Privacy Policy
        </Link>
        {" · "}
        <Link to="/terms-and-conditions" className="hover:text-ink">
          Terms and Conditions
        </Link>
      </p>
    </PageShell>
  );
}
