import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    pageHead({
      title: "Terms and Conditions | WedInvite",
      description:
        "The terms that apply when you use the WedInvite website and mobile app, including accounts, content, payments, refunds and liability.",
      path: "/terms-and-conditions",
    }),
  component: () => <LegalPage doc="terms" />,
});
