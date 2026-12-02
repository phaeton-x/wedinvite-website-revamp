import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

const FAQ = [
  {
    q: "What is WedInvite?",
    a: "WedInvite by Matrimony.com is an app for Indian weddings with many events. Add your guests once, choose which ceremonies each guest is invited to, send every household one personal invitation on WhatsApp, and see who is coming to each event.",
  },
  {
    q: "Do guests need to download an app?",
    a: "No. Guests open a personal invitation page with one tap: no app, no account. They see their events, date, time and venue, add them to their calendar and reply.",
  },
  {
    q: "How many invitations are free?",
    a: "Your first 100 invitations are free for each celebration. Free invitations are used before paid ones. One credit equals one invitation.",
  },
  {
    q: "Can family help with the guest list?",
    a: "Yes. Invite a Co-Host to help manage guests and send. Contributors add their own guests and see replies from those guests only. Only the Host changes roles.",
  },
  {
    q: "Does each function have its own count?",
    a: "Yes. Manage event-wise guest lists and RSVPs for up to 10 events, from Mehendi to Reception.",
  },
  {
    q: "What do paid invitations cost?",
    a: "After the free invitations, credit packs in the app are ₹249 for 200, ₹499 for 500, and ₹999 for 1,200. Credits belong to that celebration.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "WedInvite by Matrimony.com",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Your first 100 invitations are free",
      },
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "Organization",
      name: "WedInvite by Matrimony.com",
      url: "https://www.wedinvite.com/",
      parentOrganization: {
        "@type": "Organization",
        name: "Matrimony.com Limited",
        url: "https://www.matrimony.com/",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HomePage faq={FAQ} />
    </>
  );
}
