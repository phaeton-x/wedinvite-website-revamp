import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: "Privacy Policy | WedInvite",
      description:
        "How WedInvite collects, uses, shares and protects the personal data of Hosts and guests, and who it is shared with.",
      path: "/privacy-policy",
    }),
  component: () => <LegalPage doc="privacy" />,
});
