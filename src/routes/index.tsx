import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/landing/home";
import { SITE, pageHead, jsonLd } from "@/lib/seo";
import { APP_STORE, PLAY_STORE } from "@/lib/store";

const TITLE = "WedInvite | WhatsApp Wedding Invitations, Reminders and Live RSVPs";
const DESCRIPTION =
  "Send wedding invitations on WhatsApp, get follow-ups and reminders suggested at the right time, and see RSVPs for every event in one live list. 25 card designs. 100 free credits. On Android and iPhone.";

const FAQ = [
  {
    q: "What is WedInvite?",
    a: "WedInvite by Matrimony.com is a mobile app for Indian weddings with many events. The Host builds the guest list, sends each household one personal WhatsApp invitation with only their events, and sees RSVPs for every event as they arrive.",
  },
  {
    q: "Is WedInvite on Android and iPhone?",
    a: "Yes. The Host app is on Google Play and the App Store. Guests do not need either: they open their invitation from a link.",
  },
  {
    q: "How do follow-ups and reminders work?",
    a: "WedInvite keeps track of who has not replied. When a follow-up or a reminder is due, the app suggests it with the right guests already picked, and you tap Send. Nobody has to keep a list of who to chase.",
  },
  {
    q: "How many invitation card designs are there?",
    a: "There are 25 designs, from temple, haveli and beach venues to church, gurdwara and minimal gold-foil paper cards. Each one opens like a pair of doors. Pick one and adjust it for each event.",
  },
  {
    q: "Do guests need to download an app?",
    a: "No. Each guest gets a personal link and opens it in the phone browser. There is no guest login.",
  },
  {
    q: "How many credits are free?",
    a: "Each celebration starts with 100 free credits. 1 credit = 1 WhatsApp message to a household, including invitations, follow-ups and reminders. Free credits are used before paid ones.",
  },
  {
    q: "Can I import my contacts?",
    a: "Yes. You can import contacts or upload a file, and add more guests by hand at any time.",
  },
  {
    q: "Can family help with the guest list?",
    a: "Yes. The Host can add a Co-Host or a Contributor. A Contributor adds guests, sends invitations to those guests, and sees RSVPs only for the guests they added.",
  },
  {
    q: "Does each event have its own count?",
    a: "Yes. Wedding, Reception, Engagement, Mehendi and Sangeet each keep their own family and guest count.",
  },
  {
    q: "What do paid credits cost?",
    a: "After the 100 free credits: ₹249 for 200 credits, ₹499 for 500 credits, and ₹999 for 1,200 credits. Credits belong to that celebration and are not carried to another one.",
  },
  {
    q: "Do credits expire?",
    a: "Credits for a celebration expire 30 days after that celebration is archived.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Matrimony.com Limited",
      url: SITE,
      logo: `${SITE}/logo.png`,
      email: "support@wedinvite.com",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "WedInvite",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "MobileApplication",
      name: "WedInvite",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android, iOS",
      url: SITE,
      downloadUrl: [PLAY_STORE, APP_STORE],
      installUrl: [PLAY_STORE, APP_STORE],
      image: `${SITE}/og.jpg`,
      publisher: { "@id": `${SITE}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Each celebration starts with 100 free credits",
      },
      description: DESCRIPTION,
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
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/" }),
  component: Page,
});

function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <HomePage faq={FAQ} />
    </>
  );
}
