import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { SUPPORT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | WedInvite by Matrimony.com" },
      {
        name: "description",
        content:
          "Privacy Policy for WedInvite by Matrimony.com — how we handle host, co-host, contributor and guest data.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl font-medium">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted">
        Privacy Policy last updated on 01.07.2026.
      </p>
      <p className="mt-6 leading-relaxed text-muted">
        WedInvite (“WedInvite”, “we”, “us”, or “our”) is committed to protecting
        the privacy and personal data of all individuals who access, use,
        interact with, or are otherwise associated with the Platform.
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          1. Introduction
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          This Privacy Policy explains how WedInvite by Matrimony.com collects,
          uses, and shares personal data when you use the app and related
          guest invitation pages.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          2. Scope of this Privacy Policy
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          This Privacy Policy applies to Hosts who create and manage wedding
          events through the Platform, Co-Hosts and Contributors who are granted
          access to wedding accounts, and Guests whose information is uploaded
          or who access invitations through the Guest Webapp.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          3. Categories of Personal Data We Collect
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          WedInvite may collect personal data directly from Hosts, indirectly
          from Hosts, automatically through use of the Platform, or from
          third-party service providers. Such information may include names,
          phone numbers, event details, RSVP responses, and account information
          needed to operate the service.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          4. Purposes for Processing Personal Data
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          WedInvite processes personal data for legitimate business and
          operational purposes, including creating and managing user accounts,
          facilitating wedding planning activities, maintaining guest records,
          sending invitations and reminders, and providing support.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          5. Legal Basis for Processing
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Where required by applicable law, WedInvite processes personal data
          based upon consent, contractual necessity, compliance with legal
          obligations, legitimate business interests, or other lawful grounds.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          6. Guest Data and Host Responsibilities
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Hosts who upload, import, synchronize, or otherwise provide guest
          information through the Platform acknowledge and agree that they are
          responsible for ensuring that such information has been lawfully
          obtained. We also collect and process personal information relating to
          wedding guests who access invitations through the Guest Webapp,
          including their name, phone number, RSVP responses, and any
          information they submit on the invitation page.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">7. Communications</h2>
        <p className="mt-3 leading-relaxed text-muted">
          WedInvite may send invitations, RSVP requests, reminders,
          announcements, event updates, account notifications, security alerts,
          support communications, policy updates, and other service-related
          communications.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">
          8. Sharing of Personal Data
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          WedInvite does not sell personal data to third parties. However,
          personal data may be disclosed to trusted service providers engaged
          for cloud hosting, infrastructure services, analytics, payment
          processing, messaging delivery, and similar operational needs, subject
          to appropriate safeguards.
        </p>
      </section>

      <p className="mt-12 text-sm text-muted">
        Questions:{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="text-maroon hover:underline"
        >
          {SUPPORT_EMAIL}
        </a>
        . See also{" "}
        <Link to="/terms-and-conditions" className="text-maroon hover:underline">
          Terms and Conditions
        </Link>
        .
      </p>
    </PageShell>
  );
}
