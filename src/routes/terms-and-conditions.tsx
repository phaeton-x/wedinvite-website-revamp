import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { COMPANY, SUPPORT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | WedInvite by Matrimony.com" },
      {
        name: "description",
        content:
          "Terms and Conditions for using WedInvite by Matrimony.com.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl font-medium">
        Terms and Conditions
      </h1>
      <p className="mt-3 text-sm text-muted">
        These Terms govern use of WedInvite by Matrimony.com.
      </p>
      <p className="mt-6 leading-relaxed text-muted">
        By accessing or using WedInvite, you agree to these Terms and
        Conditions. WedInvite is a product of {COMPANY}. If you do not agree,
        do not use the Platform.
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">1. The service</h2>
        <p className="mt-3 leading-relaxed text-muted">
          WedInvite helps hosts manage wedding guest lists, send WhatsApp
          invitations, and track RSVPs for multiple events. Features may change
          as the product develops.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">2. Accounts and roles</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Hosts are responsible for their celebration account, for inviting
          Co-Hosts and Contributors, and for guest data they upload. Co-Hosts
          and Contributors must use access only as granted by the Host.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">3. Credits and payments</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Each celebration starts with free invitations as described in the app
          and on the website. Additional invitations may require credit packs
          purchased in the app. Pricing shown on the website is informational;
          the app checkout is authoritative at the time of purchase.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">4. Acceptable use</h2>
        <p className="mt-3 leading-relaxed text-muted">
          You may not misuse the Platform, upload unlawful data, spam recipients,
          or attempt to disrupt the service. Hosts must have a lawful basis to
          provide guest contact details.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">5. Contact</h2>
        <p className="mt-3 leading-relaxed text-muted">
          For questions about these Terms, write to{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-maroon hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </section>

      <p className="mt-12 text-sm text-muted">
        Also read the{" "}
        <Link to="/privacy-policy" className="text-maroon hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    </PageShell>
  );
}
