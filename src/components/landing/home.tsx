import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ArrowRight, Check, Clock, Minus, Plus, RotateCcw, Send, X } from "lucide-react";
import { GuideCard } from "@/components/blog/article";
import { getPost } from "@/content/blog";
import { CARDS, cardBySlug } from "@/lib/cards";
import {
  ARROW,
  AppLink,
  CAPS,
  DoorCard,
  H2,
  LEAD,
  MobileBar,
  PRIMARY,
  Phone,
  SECONDARY,
  SiteFooter,
  SiteHeader,
  WRAP,
  d,
} from "./ui";

const EVENTS = [
  { id: "wedding", label: "Wedding", attending: 186, waiting: 42, declined: 18, unsent: 24 },
  { id: "reception", label: "Reception", attending: 240, waiting: 61, declined: 12, unsent: 30 },
  { id: "engagement", label: "Engagement", attending: 74, waiting: 11, declined: 6, unsent: 8 },
  { id: "mehendi", label: "Mehendi", attending: 98, waiting: 20, declined: 9, unsent: 15 },
  { id: "sangeet", label: "Sangeet", attending: 120, waiting: 35, declined: 10, unsent: 12 },
] as const;

type EventId = (typeof EVENTS)[number]["id"];

const STEPS = [
  {
    title: "Design the card",
    body: "Pick one of 25 designs, then adjust it for each event.",
    src: "/screens/start.webp",
    alt: "WedInvite app showing the getting started checklist with Design your card first",
  },
  {
    title: "Build the list",
    body: "Import contacts or upload a file. A Co-Host or a Contributor can add their own guests.",
    src: "/screens/guests.webp",
    alt: "WedInvite guest list showing families and their invitation status for each event",
  },
  {
    title: "Send once, then watch",
    body: "The invitation goes on WhatsApp. The app then suggests follow-ups and reminders for you to send. Guests open a link, with no app and no login.",
    src: "/screens/invites.webp",
    alt: "WedInvite invites screen with attending, not attending, no reply and yet to send counts",
  },
];

const PERMISSIONS = [
  { label: "Add guests", host: "Yes", co: "Yes", contrib: "Yes" },
  { label: "Send invitations", host: "All guests", co: "All guests", contrib: "Own guests" },
  { label: "See RSVPs", host: "All guests", co: "All guests", contrib: "Own guests" },
  { label: "Change roles", host: "Yes", co: "", contrib: "" },
  { label: "Archive the celebration", host: "Yes", co: "", contrib: "" },
];

const PACKS = [
  { price: "249", count: "200", each: "1.25" },
  { price: "499", count: "500", each: "1.00" },
  { price: "999", count: "1,200", each: "0.83" },
];

const REPLIES = [
  { who: "Meena Aunty", initial: "M", status: "Attending", event: "Wedding", tone: "yes" },
  { who: "Ramesh Uncle", initial: "R", status: "Attending", event: "Reception · 4 guests", tone: "yes" },
  { who: "Sunita Aunty", initial: "S", status: "Not attending", event: "Reception", tone: "no" },
] as const;

const SHOWCASE = [
  "gopuram",
  "haveli-courtyard",
  "kerala-backwaters",
  "nizami-nights",
  "chapel-on-the-hill",
  "blush-deckle-sprig",
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

function useTween(target: number, ms = 420) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced) {
      setValue(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(a + (target - a) * eased);
      setValue(next);
      from.current = next;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced, ms]);
  return value;
}

/* True once the element has been on screen; used to start a section's one moment. */
function useSeen<T extends Element>(threshold = 0.35) {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/* A reply as it lands on the Host's phone. */
function Reply({
  item,
  delay,
  compact = false,
}: {
  item: (typeof REPLIES)[number];
  delay: number;
  compact?: boolean;
}) {
  const yes = item.tone === "yes";
  return (
    <div
      className={`enter-arrive flex items-center gap-3 rounded-2xl bg-paper/95 shadow-[0_18px_36px_-18px_rgba(31,23,20,0.5),0_2px_6px_-2px_rgba(31,23,20,0.12)] ring-1 ring-ink/5 backdrop-blur-md ${
        compact ? "py-2 pr-3 pl-2" : "py-2.5 pr-3.5 pl-2.5"
      }`}
      style={d(delay)}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-full bg-cream font-display font-[600] text-maroon ${
          compact ? "size-8 text-base" : "size-10 text-lg"
        }`}
        aria-hidden="true"
      >
        {item.initial}
      </span>
      <span className="min-w-0 pr-2">
        <span
          className={`block leading-tight font-medium whitespace-nowrap ${compact ? "text-[13.5px]" : "text-[15.5px]"}`}
        >
          {item.who}
        </span>
        <span
          className={`block leading-tight whitespace-nowrap text-muted ${compact ? "text-[12px]" : "text-[13.5px]"}`}
        >
          {item.event}
        </span>
      </span>
      <span
        className={`ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full font-medium ${
          compact ? "px-2 pt-1 pb-0.5 text-[11.5px]" : "px-2.5 pt-1 pb-0.5 text-[12.5px]"
        } ${yes ? "bg-yes-bg text-yes" : "bg-[#f4e6e3] text-no"}`}
      >
        <span className="tick grid size-3.5 -translate-y-px place-items-center rounded-full bg-current">
          {yes ? (
            <Check className="size-2.5 text-paper" strokeWidth={3} aria-hidden="true" />
          ) : (
            <X className="size-2.5 text-paper" strokeWidth={3} aria-hidden="true" />
          )}
        </span>
        {item.status}
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-wall lg:min-h-[max(100svh,720px)]">
      <div className={`${WRAP} relative z-10 pt-28 sm:pt-32 lg:pt-[max(8.5rem,17svh)]`}>
        <div className="max-w-[36rem] lg:max-w-[min(38rem,47vw)]">
          <h1
            className="enter font-display text-[3.15rem] leading-[0.94] font-[520] tracking-[-0.018em] text-ink sm:text-[4.5rem] lg:text-[clamp(4rem,6vw,6rem)]"
            style={d(80)}
          >
            See who is{" "}
            <em className="font-[500] text-maroon italic">coming</em>, without
            sending another message.
          </h1>
          <p
            className="enter mt-7 max-w-[31rem] text-lg leading-relaxed text-ink/70 sm:text-xl"
            style={d(200)}
          >
            Send the invitation on WhatsApp. WedInvite keeps track of who has
            not replied and lines up the follow-ups and reminders, so you just
            tap Send. Every reply lands in one live count for each event.
          </p>
          <div
            className="enter mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={d(320)}
          >
            <AppLink campaign="home-hero" className={PRIMARY}>
              Start with 100 free credits
              <ArrowRight className={ARROW} aria-hidden="true" />
            </AppLink>
            <a href="#reminders" className={SECONDARY}>
              See how reminders work
            </a>
          </div>
          <p className="enter mt-6 text-sm text-ink/60" style={d(420)}>
            On Android and iPhone. Guests reply from a link, no app needed.
          </p>
        </div>
      </div>

      {/* Desktop: the family photograph sits against the same wall as the page. */}
      <div className="absolute right-0 bottom-0 hidden aspect-[16/9] w-[76%] lg:block xl:w-[80%]">
        <img
          src="/images/family.webp"
          srcSet="/images/family-1000.webp 1000w, /images/family.webp 2000w"
          sizes="80vw"
          alt="Three generations of a family on a sofa, laughing as they read replies on a phone"
          width={2000}
          height={1125}
          fetchPriority="high"
          decoding="async"
          className="enter-develop wall-photo h-full w-full object-cover object-bottom"
          style={d(0)}
        />
      </div>
      <div
        className="absolute top-[max(8.5rem,17svh)] right-[max(3rem,5vw)] z-10 hidden w-[21rem] flex-col gap-3 lg:flex xl:w-[22rem]"
        aria-hidden="true"
      >
        {REPLIES.map((r, i) => (
          <div key={r.who} className={i === 1 ? "mr-8" : i === 2 ? "mr-2" : ""}>
            <Reply item={r} delay={900 + i * 520} />
          </div>
        ))}
      </div>

      {/* Phone and tablet: photograph below the copy, the wall carried through. */}
      <div className="lg:hidden">
        <div
          className="relative z-10 mt-10 mr-5 ml-auto flex w-[min(18.5rem,82%)] flex-col gap-2 sm:mr-8"
          aria-hidden="true"
        >
          {REPLIES.slice(0, 2).map((r, i) => (
            <Reply key={r.who} item={r} delay={700 + i * 480} compact />
          ))}
        </div>
        <div className="-mt-6 aspect-[4/3] w-full sm:aspect-[16/10]">
          <img
            src="/images/family-1000.webp"
            srcSet="/images/family-1000.webp 1000w, /images/family.webp 2000w"
            sizes="100vw"
            alt="Three generations of a family on a sofa, laughing as they read replies on a phone"
            width={2000}
            height={1125}
            decoding="async"
            className="enter-develop wall-photo-stacked h-full w-full object-cover object-[62%_100%]"
            style={d(120)}
          />
        </div>
      </div>
    </section>
  );
}

/* Concerns pinned to the family chat screenshot: x is the right edge of the
   message bubble and y the middle of its text line, both as % of the image. */
const NOTES = [
  { x: 65, y: 37.5, text: "Which events? How many people?" },
  { x: 22, y: 52.5, text: "Yes to what?" },
  { x: 80.5, y: 70.4, text: "Is this the latest copy?" },
  { x: 67.5, y: 85.4, text: "Someone has to chase this" },
  { x: 84.5, y: 94.2, text: "No reply at all" },
];

/* The fix for each concern, in the same order. */
const FIXES = [
  "A head count per event",
  "Attending or not, per event",
  "One shared list, no copies",
  "Suggested, you tap Send",
  "No reply is flagged",
];

type Status = "yes" | "no" | "wait";
const CHIP: Record<Status, string> = {
  yes: "bg-yes-bg text-yes",
  no: "bg-[#f4e6e3] text-no",
  wait: "bg-wait/10 text-wait",
};

function Pin({ n, fix = false }: { n: number; fix?: boolean }) {
  return (
    <span
      className={`grid size-6 shrink-0 place-items-center rounded-full pt-px font-caps text-[13px] text-paper shadow-[0_6px_12px_-6px_rgba(31,23,20,0.7)] ring-2 ring-paper ${
        fix ? "bg-yes" : "bg-maroon"
      }`}
    >
      {n}
    </span>
  );
}

/* Shared frame so both phones are the same size and shape. */
const SCREEN = "relative w-[15.5rem] shrink-0 aspect-[760/1292]";

function StatusChip({ ev, st }: { ev: string; st: Status }) {
  return (
    <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 pt-[3px] pb-[1px] text-[10px] font-medium ${CHIP[st]}`}>
      {st === "yes" ? (
        <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
      ) : st === "no" ? (
        <X className="size-2.5" strokeWidth={3} aria-hidden="true" />
      ) : (
        <Clock className="size-2.5" strokeWidth={2.5} aria-hidden="true" />
      )}
      {ev}
    </span>
  );
}

/* The same guests as the chat, as they look in the WedInvite app. */
function AppScreen() {
  const guests: { who: string; meta: string; events: [string, Status][] }[] = [
    { who: "Meena Aunty", meta: "2 guests", events: [["Mehendi", "yes"], ["Wedding", "yes"], ["Reception", "no"]] },
    { who: "Ramesh Uncle", meta: "4 guests", events: [["Reception", "yes"]] },
    { who: "Divya", meta: "No reply", events: [["Sangeet", "wait"], ["Wedding", "wait"]] },
    { who: "Karthik", meta: "No reply", events: [["Wedding", "wait"]] },
  ];
  return (
    <div
      className={`${SCREEN} flex flex-col overflow-hidden rounded-[1.6rem] bg-[#f6f1ea] shadow-[0_20px_26px_-8px_rgba(74,18,28,0.25)]`}
      role="img"
      aria-label="The WedInvite guest list: a head count per event, each guest's reply event by event, and a suggested follow-up for guests who have not replied"
    >
      <div className="bg-maroon px-3.5 pt-3 pb-2.5 text-paper">
        <p className="text-[13px] leading-tight font-medium">Priya &amp; Ajay</p>
        <p className="text-[10.5px] leading-tight text-paper/75">Guest list · shared with 3 family</p>
      </div>
      <div className="grid grid-cols-3 gap-1.5 px-2.5 pt-2.5">
        {[
          ["Mehendi", 98],
          ["Wedding", 186],
          ["Reception", 240],
        ].map(([ev, n]) => (
          <div key={ev} className="rounded-lg bg-paper px-2 pt-1.5 pb-1 ring-1 ring-line">
            <p className="text-[9.5px] text-muted">{ev}</p>
            <p className="num font-display text-[1.15rem] leading-none font-[560]">{n}</p>
          </div>
        ))}
      </div>
      <ul className="mx-2.5 mt-2 overflow-hidden rounded-lg bg-paper ring-1 ring-line">
        {guests.map((g) => (
          <li key={g.who} className="border-b border-line pt-2 pr-5 pb-1.5 pl-2.5 last:border-b-0">
            <p className="flex items-baseline justify-between text-[11.5px] font-medium">
              {g.who}
              <span className={`text-[9.5px] font-normal ${g.meta === "No reply" ? "text-wait" : "text-muted"}`}>{g.meta}</span>
            </p>
            <div className="mt-1 flex flex-wrap gap-1">
              {g.events.map(([ev, st]) => (
                <StatusChip key={ev} ev={ev} st={st} />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mx-2.5 mt-auto mb-2.5 flex items-center gap-2 rounded-lg bg-paper px-2.5 py-2 ring-1 ring-line">
        <p className="flex-1 text-[10.5px] leading-snug">2 guests have not replied. Send a follow-up?</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-maroon px-2.5 pt-1 pb-0.5 text-[10.5px] font-medium text-paper">
          <Send className="size-2.5" aria-hidden="true" />
          Send
        </span>
      </div>
    </div>
  );
}

/* Where each fix shows on the app screen, as % of the screen. */
const FIX_PINS = [
  { x: 96, y: 18 },
  { x: 96, y: 36 },
  { x: 96, y: 4.5 },
  { x: 96, y: 92 },
  { x: 96, y: 58 },
];

function PairList({ items, fix = false }: { items: string[]; fix?: boolean }) {
  return (
    <ol className="grid w-full">
      {items.map((t, i) => (
        <li
          key={t}
          className={`flex min-h-[3.1rem] items-center gap-3 border-t border-ink/10 py-1.5 font-display text-[1.1rem] leading-tight ${
            fix ? "font-[540] text-ink" : "font-[500] text-maroon italic"
          }`}
        >
          <Pin n={i + 1} fix={fix} />
          {t}
        </li>
      ))}
    </ol>
  );
}

/* The usual way (the family chat) set against the same guests in WedInvite,
   mirrored so the two lists meet in the middle and line up row by row. */
function Pains() {
  const card = "flex flex-col items-center gap-6 rounded-[1.75rem] p-5 sm:flex-row sm:p-7";
  return (
    <section className="bg-paper">
      <div className={`${WRAP} py-20 lg:py-24`}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className={`${H2} lg:col-span-7 lg:text-[3.4rem]`}>
            The count is in the chats. The list is in a spreadsheet.
          </h2>
          <p className="text-[17px] leading-relaxed text-muted lg:col-span-5">
            Five events, three people updating, and replies like “haan” and 👍.
            Here is where the numbers go wrong, and the same guests in
            WedInvite.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
          <figure className={`${card} bg-wall`}>
            <div className={SCREEN}>
              <img
                src="/images/family-chat.webp"
                alt="A family WhatsApp group: Meena Aunty replies Haan, aa rahe hain, Ramesh Uncle sends a thumbs up, Amma shares guest_list_FINAL_final_v3.xlsx, Divya says she will confirm by Sunday, and Karthik has not replied"
                width={760}
                height={1292}
                loading="lazy"
                decoding="async"
                className="h-full w-full drop-shadow-[0_20px_26px_rgba(74,18,28,0.2)]"
              />
              {NOTES.map((n, i) => (
                <span
                  key={n.text}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  aria-hidden="true"
                >
                  <Pin n={i + 1} />
                </span>
              ))}
            </div>
            <figcaption className="w-full">
              <p className={`${CAPS} mb-4 text-muted`}>The usual way</p>
              <PairList items={NOTES.map((n) => n.text)} />
            </figcaption>
          </figure>

          <figure className={`${card} bg-cream`}>
            <figcaption className="order-2 w-full sm:order-1">
              <p className={`${CAPS} mb-4 text-maroon`}>With WedInvite</p>
              <PairList items={FIXES} fix />
            </figcaption>
            <div className="relative order-1 shrink-0 sm:order-2">
              <AppScreen />
              {FIX_PINS.map((p, i) => (
                <span
                  key={i}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  aria-hidden="true"
                >
                  <Pin n={i + 1} fix />
                </span>
              ))}
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* Same numbers as the Wedding tab in the event counts: 270 invited, 24 not
   sent yet, so 246 sent. 140 + 64 = 204 replied (186 attending + 18 not),
   leaving 42 awaiting reply. */
const TOTAL = 246;

type FlowStep = {
  title: string;
  badge: string;
  suggest: string;
  text: string;
  action: string;
  sendTo: number;
  sendLabel: string;
  replies?: number;
  repliesLabel: string;
};

const FLOW: FlowStep[] = [
  {
    title: "Send the invitation",
    badge: "You start it",
    suggest: "Wedding invitation ready for 246 guests.",
    text: "Dear Meena Aunty, Priya & Ajay joyfully invite you to their Wedding.",
    action: "View Invitation",
    sendTo: 246,
    sendLabel: "guests",
    replies: 140,
    repliesLabel: "replied",
  },
  {
    title: "Send the follow-up",
    badge: "Suggested by WedInvite",
    suggest: "106 guests have not replied. Send them a follow-up?",
    text: "Meena Aunty, Priya & Ajay would love to know if you can join them. It takes one tap to reply.",
    action: "Reply now",
    sendTo: 106,
    sendLabel: "guests",
    replies: 64,
    repliesLabel: "more replied",
  },
  {
    title: "Send the reminder",
    badge: "Suggested by WedInvite",
    suggest: "The Wedding is this Sunday. Remind the 186 attending?",
    text: "See you this Sunday for the Wedding, Meena Aunty. The date, time and venue are on your invitation.",
    action: "View details",
    sendTo: 186,
    sendLabel: "guests",
    repliesLabel: "Guests arrive with the details",
  },
];

/* The order things happen in, card by card. ms is how long each beat holds. */
type Beat = "suggest" | "tap" | "send" | "reply";
const SCRIPT: { card: number; beat: Beat; ms: number }[] = [
  { card: 0, beat: "suggest", ms: 900 },
  { card: 0, beat: "tap", ms: 600 },
  { card: 0, beat: "send", ms: 1500 },
  { card: 0, beat: "reply", ms: 1800 },
  { card: 1, beat: "suggest", ms: 1600 },
  { card: 1, beat: "tap", ms: 600 },
  { card: 1, beat: "send", ms: 1400 },
  { card: 1, beat: "reply", ms: 1800 },
  { card: 2, beat: "suggest", ms: 1600 },
  { card: 2, beat: "tap", ms: 600 },
  { card: 2, beat: "send", ms: 1400 },
  { card: 2, beat: "reply", ms: 0 },
];
const ORDER: Beat[] = ["suggest", "tap", "send", "reply"];

function FlowCard({ step, i, reached }: { step: FlowStep; i: number; reached: Beat | null }) {
  const at = (b: Beat) => reached !== null && ORDER.indexOf(reached) >= ORDER.indexOf(b);
  const tapped = at("tap");
  const sent = useTween(at("send") ? step.sendTo : 0, 1100);
  const replied = useTween(at("reply") && step.replies ? step.replies : 0, 1300);

  return (
    <div
      className="seq-item flex h-full flex-col rounded-[1.5rem] bg-paper p-4 shadow-[0_24px_48px_-36px_rgba(74,18,28,0.5)] ring-1 ring-line sm:p-5"
      data-on={reached !== null}
    >
      <p className="text-[12.5px] font-medium tracking-[0.01em] text-muted">{step.badge}</p>
      <h3 className="mt-1.5 flex items-baseline gap-2.5 font-display text-[1.6rem] leading-none font-[560]">
        <span className="num font-caps text-lg text-maroon">{i + 1}</span>
        {step.title}
      </h3>

      {/* What the Host sees in the app: a suggestion, then their tap. */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-cream py-2.5 pr-2.5 pl-3.5">
        <p className="flex-1 text-[13.5px] leading-snug text-ink">{step.suggest}</p>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 pt-2 pb-1.5 text-[13px] font-medium text-paper transition-[background-color,transform] duration-200 ease-[var(--ease-out-strong)] ${
            tapped ? "bg-yes" : "bg-maroon"
          } ${reached === "tap" ? "scale-[0.92]" : "scale-100"}`}
        >
          {tapped ? (
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          ) : (
            <Send className="size-3.5" aria-hidden="true" />
          )}
          {tapped ? "Sent" : "Send"}
        </span>
      </div>

      {/* The message the guest gets on WhatsApp. */}
      <div className="mt-3 flex-1">
        <div className="rounded-2xl rounded-tl-md bg-[#e9f6e3] px-3.5 pt-2.5 pb-2 ring-1 ring-black/5">
          <p className="text-[14px] leading-snug text-ink">{step.text}</p>
          <p className="mt-1.5 text-[13px] font-medium text-maroon">{step.action} ›</p>
        </div>
      </div>

      {/* What happens next: delivery, then replies. */}
      <div className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-3.5">
        <div className={`transition-opacity duration-300 ${at("send") ? "opacity-100" : "opacity-35"}`}>
          <p className="text-[13px] text-muted">
            Sent to <span className="num font-medium text-ink">{sent}</span> {step.sendLabel}
          </p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-cream">
            <div
              className="h-full w-full origin-left rounded-full bg-send"
              style={{ transform: `scaleX(${sent / step.sendTo})` }}
            />
          </div>
        </div>
        <p
          className={`flex items-start gap-2 text-[14px] leading-tight font-medium transition-opacity duration-300 ${
            at("reply") ? "opacity-100" : "opacity-35"
          }`}
        >
          <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-yes-bg text-yes">
            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
          </span>
          {step.replies ? (
            <span>
              <span className="num">{replied}</span> {step.repliesLabel}
            </span>
          ) : (
            step.repliesLabel
          )}
        </p>
      </div>
    </div>
  );
}

/* The USP, told as one wedding: WedInvite tracks who to chase; you tap Send. */
function Reminders() {
  const reduced = usePrefersReducedMotion();
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  const [pos, setPos] = useState(-1);
  const [run, setRun] = useState(0);
  const replay = () => {
    setRun((n) => n + 1);
    setPos(-1);
  };

  useEffect(() => {
    if (!seen) return;
    if (reduced) {
      setPos(SCRIPT.length - 1);
      return;
    }
    if (pos >= SCRIPT.length - 1) return;
    const wait = pos < 0 ? 400 : SCRIPT[pos].ms;
    const t = window.setTimeout(() => setPos((p) => p + 1), wait);
    return () => clearTimeout(t);
  }, [seen, reduced, pos]);

  const reachedFor = (card: number): Beat | null => {
    let last: Beat | null = null;
    for (let k = 0; k <= pos; k++) if (SCRIPT[k].card === card) last = SCRIPT[k].beat;
    return last;
  };

  const repliedTotal = FLOW.reduce(
    (sum, f, i) => (reachedFor(i) === "reply" && f.replies ? sum + f.replies : sum),
    0,
  );

  return (
    <section id="reminders" className="scroll-mt-16 bg-cream">
      <div className={`${WRAP} py-20 lg:py-20`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className={`${H2} lg:col-span-7 lg:text-[3.4rem]`}>
            Stop chasing RSVPs. WedInvite tells you{" "}
            <em className="font-[500] text-maroon italic">who to follow up</em>.
          </h2>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-muted">
              WedInvite keeps track of who has not replied and suggests the
              follow-up or reminder with the right guests already picked. You
              tap Send. Sample numbers for the Wedding, the same as the event counts below.
            </p>
            <RepliedPanel key={run} value={repliedTotal} reduced={reduced} onReplay={replay} />
          </div>
        </div>

        <div ref={ref} className="mt-10 lg:mt-8">
          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-6">
            {FLOW.map((f, i) => (
              <li key={f.title} className="relative">
                <FlowCard key={run} step={f} i={i} reached={reachedFor(i)} />
                {i < FLOW.length - 1 && (
                  <span
                    className="absolute -bottom-8 left-1/2 z-10 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-cream text-maroon lg:top-1/2 lg:-right-[1.45rem] lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <ArrowRight className="size-4 rotate-90 lg:rotate-0" strokeWidth={2.25} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function RepliedPanel({ value, reduced, onReplay }: { value: number; reduced: boolean; onReplay: () => void }) {
  const replied = useTween(value, 1300);
  return (
    <div className="mt-5 rounded-2xl bg-paper px-4 pt-3 pb-3.5 ring-1 ring-line">
      <div className="flex items-center gap-3">
        <p className="flex-1 text-[14px] text-muted">Wedding replies in</p>
        <p className="num font-display text-[1.9rem] leading-none font-[540] text-maroon" aria-live="polite">
          {replied}
          <span className="text-[1.1rem] text-muted"> of {TOTAL}</span>
        </p>
        {!reduced && (
          <button
            type="button"
            onClick={onReplay}
            aria-label="Play again"
            title="Play again"
            className="-mr-1.5 grid size-9 shrink-0 place-items-center rounded-full text-maroon transition-[background-color,transform] duration-150 hover:bg-cream active:scale-[0.97]"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream">
        <div className="h-full w-full origin-left rounded-full bg-yes" style={{ transform: `scaleX(${replied / TOTAL})` }} />
      </div>
    </div>
  );
}

function Designs() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  const [demo, setDemo] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const a = window.setTimeout(() => setDemo(true), 500);
    const b = window.setTimeout(() => setDemo(false), 3600);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [seen]);

  const picks = SHOWCASE.map((s) => cardBySlug(s)!).filter(Boolean);

  return (
    <section id="designs" className="bg-paper">
      <div className={`${WRAP} py-24 lg:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-7`}>
            Invitation cards that open like doors.
          </h2>
          <div className="lg:col-span-5">
            <p className={`${LEAD} max-w-md`}>
              {CARDS.length} designs, from temple gopurams and haveli courtyards
              to beach mandaps and gold-foil paper. Pick one and adjust it for
              each event.
            </p>
          </div>
        </div>
        <div
          ref={ref}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:mt-16 lg:grid-cols-6"
        >
          {picks.map((card, i) => (
            <div key={card.slug} className={i >= 4 ? "hidden sm:block" : ""}>
              <DoorCard card={card} open={i === 0 && demo} />
              <p className="mt-3 font-display text-[1.35rem] leading-tight font-[600]">{card.name}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted">
            <span className="hidden lg:inline">Hover a card to open it.</span>
            <span className="lg:hidden">Tap a card to open it.</span>
          </p>
          <a href="/designs" className={SECONDARY}>
            See all {CARDS.length} card designs
            <ArrowRight className={ARROW} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    if (!wide.matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i")));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="work" className="bg-cream">
      <div className={`${WRAP} grid grid-cols-1 gap-10 py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
        <div className="lg:col-span-6">
          <h2 className={`${H2} max-w-md`}>Three steps, then the list runs itself.</h2>
          <ol className="mt-12 lg:mt-16">
            {STEPS.map((step, i) => {
              const on = active === i;
              return (
                <li
                  key={step.title}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  data-i={i}
                  className="relative flex flex-col justify-center py-8 lg:min-h-[62vh] lg:py-0"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`num font-caps text-xl transition-colors duration-300 ease-[var(--ease-out-strong)] ${
                        on ? "text-maroon" : "text-muted lg:text-ink/30"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-[2.2rem] leading-tight font-[540] transition-colors duration-300 ease-[var(--ease-out-strong)] ${
                          on ? "text-ink" : "text-ink lg:text-ink/35"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2 max-w-md text-lg leading-relaxed transition-colors duration-300 ease-[var(--ease-out-strong)] ${
                          on ? "text-muted" : "text-muted lg:text-ink/30"
                        }`}
                      >
                        {step.body}
                      </p>
                    </div>
                  </div>
                  <Phone src={step.src} alt={step.alt} className="mt-8 ml-9 w-52 self-start sm:w-60 lg:hidden" />
                </li>
              );
            })}
          </ol>
        </div>
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-[4.5rem] flex h-[calc(100svh-4.5rem)] items-center justify-center py-6">
            <div className="relative w-[min(17.5rem,calc((100svh-8rem)*0.44))] xl:w-[min(19rem,calc((100svh-8rem)*0.44))]">
              <div
                className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wall/70"
                aria-hidden="true"
              />
              <div
                className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[176%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass/25"
                aria-hidden="true"
              />
              <Phone src={STEPS[0].src} alt="" className="invisible" />
              {STEPS.map((step, i) => (
                <Phone
                  key={step.src}
                  src={step.src}
                  alt={step.alt}
                  className={`absolute inset-0 transition-[opacity,transform,filter] duration-500 ease-[var(--ease-out-strong)] ${
                    active === i
                      ? "translate-y-0 scale-100 opacity-100 blur-0"
                      : `pointer-events-none scale-[0.97] opacity-0 blur-[2px] ${
                          i < active ? "-translate-y-4" : "translate-y-4"
                        }`
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Guests() {
  return (
    <section className="bg-paper">
      <div className={`${WRAP} grid grid-cols-1 items-center gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
        <div className="group relative lg:col-span-7">
          <div className="overflow-hidden rounded-[1.75rem] bg-wall">
            <img
              src="/images/couple.webp"
              srcSet="/images/couple-1000.webp 1000w, /images/couple.webp 2000w"
              sizes="(min-width: 1024px) 55vw, 100vw"
              alt="A couple on a wooden swing, smiling at an invitation on his phone"
              width={2000}
              height={1125}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[58%_40%] transition-transform duration-[900ms] ease-[var(--ease-out-strong)] group-hover:scale-[1.025] sm:aspect-[16/11]"
            />
          </div>
          <div className="absolute right-3 -bottom-24 w-[80%] sm:right-8 sm:-bottom-8 sm:w-[min(19rem,78%)] lg:-right-8">
            <div className="rounded-2xl rounded-br-md bg-[#e9f6e3] p-4 shadow-[0_24px_44px_-20px_rgba(31,23,20,0.45)] ring-1 ring-black/5">
              <p className="text-[14px] leading-snug text-ink sm:text-[15px]">
                Dear Ramesh Uncle, Priya &amp; Ajay joyfully invite you to
                celebrate their wedding union. You are warmly invited to:
                Wedding · Reception.
              </p>
              <p className="mt-3 rounded-xl bg-paper px-3 pt-2 pb-1.5 text-center text-sm font-medium text-maroon">
                View Invitation
              </p>
            </div>
          </div>
        </div>
        <div className="pt-20 sm:pt-6 lg:col-span-5 lg:pt-0">
          <h2 className={H2}>Guests open a link. Nothing to install.</h2>
          <p className={`${LEAD} mt-6 max-w-md`}>
            Each invitation goes out on WhatsApp with a personal link. The guest
            opens their own invitation page in the phone browser and replies
            there. No app and no login.
          </p>
          <ul className="mt-10 max-w-md border-t border-line">
            {[
              "A personal link for every guest",
              "Their reply lands in the count for that event",
              "Confirmations show up as they arrive",
            ].map((line) => (
              <li key={line} className="flex items-center gap-3.5 border-b border-line py-4 text-[17px]">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-yes-bg text-yes">
                  <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CountRow({
  label,
  value,
  total,
  tone,
}: {
  label: string;
  value: number;
  total: number;
  tone: string;
}) {
  const shown = useTween(value);
  return (
    <li className="border-b border-line py-5 last:border-b-0">
      <div className="flex items-baseline justify-between gap-6">
        <span className="flex items-center gap-3 text-muted">
          <span className={`size-2.5 rounded-full ${tone}`} aria-hidden="true" />
          {label}
        </span>
        <span className="num font-display text-[2.75rem] leading-none font-[520] sm:text-5xl">
          {shown}
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cream">
        <div
          className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-[var(--ease-out-strong)] ${tone}`}
          style={{ transform: `scaleX(${Math.max(0.03, value / total)})` }}
        />
      </div>
    </li>
  );
}

function Counts() {
  const [id, setId] = useState<EventId>("wedding");
  const active = EVENTS.find((e) => e.id === id) ?? EVENTS[0];
  const total = active.attending + active.waiting + active.declined + active.unsent;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const box = useRef<HTMLDivElement | null>(null);
  const strip = useRef<HTMLDivElement | null>(null);
  const playing = !reduced && inView;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = () => {
    const i = EVENTS.findIndex((x) => x.id === id);
    setId(EVENTS[(i + 1) % EVENTS.length].id);
  };
  // Picking an event restarts the 1-second timer from that event.
  const pick = (n: EventId) => setId(n);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(next, 1000);
    return () => clearTimeout(t);
    // next reads the current id, which is already a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, id]);

  useEffect(() => {
    const measure = () => {
      const i = EVENTS.findIndex((x) => x.id === id);
      const el = tabs.current[i];
      if (el) {
        setPill({ x: el.offsetLeft, w: el.offsetWidth });
        strip.current?.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [id]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = EVENTS.findIndex((x) => x.id === id);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % EVENTS.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + EVENTS.length) % EVENTS.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = EVENTS.length - 1;
    else return;
    e.preventDefault();
    pick(EVENTS[n].id);
    tabs.current[n]?.focus();
  };

  return (
    <div
      ref={box}
      className="rounded-[1.75rem] bg-paper p-5 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8"
    >
      <div
        ref={strip}
        role="tablist"
        aria-label="Event"
        onKeyDown={onKey}
        className="relative -mx-1 flex gap-1 overflow-x-auto rounded-full bg-cream p-1 [scrollbar-width:none]"
      >
        {pill && (
          <span
            className="absolute top-1 bottom-1 left-0 rounded-full bg-maroon shadow-[0_6px_14px_-8px_rgba(74,18,28,0.8)] transition-[transform,width] duration-300 ease-[var(--ease-out-strong)]"
            style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
            aria-hidden="true"
          />
        )}
        {EVENTS.map((item, i) => {
          const on = item.id === id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="counts-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(item.id)}
              className={`relative z-10 min-h-11 shrink-0 rounded-full px-4 pt-0.5 text-sm font-medium transition-[color,transform] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.97] ${
                on ? "text-paper" : "text-muted hover:text-ink"
              } ${!pill && on ? "bg-maroon" : ""}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <ul id="counts-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="mt-4">
        <CountRow label="Attending" value={active.attending} total={total} tone="bg-yes" />
        <CountRow label="Awaiting reply" value={active.waiting} total={total} tone="bg-wait" />
        <CountRow label="Not attending" value={active.declined} total={total} tone="bg-no" />
        <CountRow label="Yet to send" value={active.unsent} total={total} tone="bg-send" />
      </ul>
    </div>
  );
}

function CountsSection() {
  return (
    <section id="counts" className="relative overflow-hidden bg-maroon-deep text-paper">
      <div
        className="pointer-events-none absolute -top-1/3 -left-1/4 aspect-square w-[70%] rounded-full bg-maroon/60 blur-[120px]"
        aria-hidden="true"
      />
      <div className={`${WRAP} relative grid grid-cols-1 items-center gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
        <div className="min-w-0 lg:col-span-5">
          <h2 className={H2}>A separate count for each event.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/75">
            The same family is not on every event. Each event keeps its own
            count of who is attending, waiting, not attending, or yet to be
            sent an invitation.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <Counts />
        </div>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section id="roles" className="bg-cream">
      <div className={`${WRAP} py-24 lg:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-7`}>
            The family can help. They do not all get the same control.
          </h2>
          <p className={`${LEAD} max-w-md lg:col-span-5`}>
            Host owns the celebration. A Co-Host can also share an invite code.
            A Contributor sees RSVPs only for the guests they added.
          </p>
        </div>
        <div className="mt-14 overflow-x-auto rounded-[1.75rem] bg-paper shadow-[0_30px_60px_-44px_rgba(74,18,28,0.5)] ring-1 ring-line">
          <table className="w-full text-left">
            <caption className="sr-only">What each role can do</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-5 text-sm font-medium text-muted sm:px-8 sm:py-6">
                  Can they
                </th>
                {["Host", "Co-Host", "Contributor"].map((r) => (
                  <th
                    key={r}
                    scope="col"
                    className="px-2 py-5 font-display text-[17px] font-[600] whitespace-nowrap sm:px-6 sm:py-6 sm:text-[1.5rem]"
                  >
                    {r}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-line transition-colors duration-150 last:border-b-0 hover:bg-cream/50"
                >
                  <th scope="row" className="px-4 py-4 text-sm font-normal sm:px-8 sm:py-5 sm:text-base">
                    {row.label}
                  </th>
                  {[row.host, row.co, row.contrib].map((cell, i) => (
                    <td key={i} className="px-2 py-4 text-[13px] sm:px-6 sm:py-5 sm:text-[15px]">
                      {cell ? (
                        <span className="inline-flex items-start gap-2 text-ink sm:items-center">
                          <span className="hidden size-5 shrink-0 place-items-center rounded-full bg-yes-bg text-yes sm:grid">
                            <Check className="size-3" strokeWidth={2.75} aria-hidden="true" />
                          </span>
                          {cell}
                        </span>
                      ) : (
                        <span className="text-ink/35">
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Not allowed</span>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-paper">
      <div className={`${WRAP} grid grid-cols-1 gap-12 py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
        <div className="lg:col-span-4">
          <h2 className={H2}>100 credits to start.</h2>
          <p className={`${LEAD} mt-6 max-w-xs`}>
            Free credits are used first. What you buy stays with that
            celebration. It does not move to the next one.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8 lg:grid-cols-4">
          <div className="relative flex min-h-48 flex-col justify-between overflow-hidden rounded-[1.5rem] bg-maroon p-5 text-paper sm:p-6">
            <div className="absolute -top-10 -right-10 size-32 rounded-full border border-paper/15" aria-hidden="true" />
            <p className={`${CAPS} text-paper/80`}>Free</p>
            <div>
              <p className="num font-display text-[4rem] leading-none font-[520]">100</p>
              <p className="mt-2 text-sm text-paper/80">invitations</p>
            </div>
          </div>
          {PACKS.map((pack) => (
            <div key={pack.price} className="flex min-h-48 flex-col justify-between rounded-[1.5rem] bg-cream p-5 sm:p-6">
              <p className={`${CAPS} text-muted`}>{pack.count} invitations</p>
              <div>
                <p className="num font-display text-[3.1rem] leading-none font-[520] sm:text-[3.4rem]">
                  <span className="mr-0.5 align-[0.3em] text-[1.6rem] text-muted">₹</span>
                  {pack.price}
                </p>
                <p className="mt-2 text-sm text-muted">About ₹{pack.each} each</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  q,
  a,
  open,
  onToggle,
  id,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <div className="border-t border-ink/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          id={`${id}-q`}
          onClick={onToggle}
          className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium transition-colors duration-150 hover:text-maroon"
        >
          {q}
          <span
            className={`relative grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-200 ${
              open ? "bg-maroon text-paper" : "bg-paper text-muted group-hover:text-maroon"
            }`}
            aria-hidden="true"
          >
            <Plus
              className={`absolute size-4 transition-[opacity,transform] duration-200 ease-[var(--ease-out-strong)] ${
                open ? "scale-50 rotate-90 opacity-0" : "opacity-100"
              }`}
            />
            <Minus
              className={`absolute size-4 transition-[opacity,transform] duration-200 ease-[var(--ease-out-strong)] ${
                open ? "opacity-100" : "scale-50 -rotate-90 opacity-0"
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out-strong)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-xl pb-6 leading-relaxed text-muted">{a}</p>
        </div>
      </div>
    </div>
  );
}

const GUIDE_PICKS = [
  "wedding-invitation-message-for-whatsapp",
  "invite-some-guests-to-some-functions",
  "how-to-manage-wedding-guest-list",
];

function Guides() {
  const posts = GUIDE_PICKS.map((slug) => getPost(slug)).filter((p) => p !== undefined);
  return (
    <section id="guides" className="bg-paper">
      <div className={`${WRAP} py-24 lg:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-7`}>Guides for the guest list and the replies.</h2>
          <p className={`${LEAD} max-w-md lg:col-span-5`}>
            Invitation messages for every function, who to invite to what, and
            free templates for the list and the RSVPs.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {posts.map((post, i) => (
            <li key={post.slug} className={i === 2 ? "sm:hidden lg:block" : ""}>
              <GuideCard post={post} />
            </li>
          ))}
        </ul>
        <a href="/blog" className={`${SECONDARY} mt-12`}>
          All guides
          <ArrowRight className={ARROW} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="relative isolate overflow-hidden bg-henna">
      <div className="lg:absolute lg:inset-0">
        <img
          src="/images/mehndi.webp"
          srcSet="/images/mehndi-1000.webp 1000w, /images/mehndi.webp 2000w"
          sizes="100vw"
          alt="A bride’s hennaed hand, red and gold bangles at the wrist, resting in the groom’s open palm"
          width={2000}
          height={1125}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-[30%_60%] lg:aspect-auto lg:h-full lg:object-[40%_70%]"
        />
      </div>
      <div className={`${WRAP} relative flex py-16 lg:min-h-[max(88svh,640px)] lg:items-start lg:justify-end lg:py-32`}>
        <div className="max-w-md lg:mr-[2%] lg:text-right">
          <h2 className="font-display text-[3rem] leading-[0.98] font-[540] tracking-[-0.012em] text-maroon-deep sm:text-[4.2rem]">
            The list is ready when the replies start.
          </h2>
          <div className="mt-8 flex lg:justify-end">
            <AppLink campaign="home-closing" className={PRIMARY}>
              Get the app
              <ArrowRight className={ARROW} aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage({ faq }: { faq: { q: string; a: string }[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      <main id="top">
        <Hero />
        <Pains />
        <Reminders />
        <Designs />
        <Steps />
        <Guests />
        <CountsSection />
        <Roles />
        <Pricing />

        <section id="questions" className="bg-cream">
          <div className={`${WRAP} grid grid-cols-1 gap-10 py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
            <h2 className={`${H2} lg:col-span-4`}>Questions, answered.</h2>
            <div className="lg:col-span-8">
              {faq.map((item, i) => (
                <FaqItem
                  key={item.q}
                  id={`faq-${i}`}
                  q={item.q}
                  a={item.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
              <div className="border-t border-ink/10" />
            </div>
          </div>
        </section>

        <Guides />
        <Closing />
      </main>

      <SiteFooter />
      <MobileBar />
    </div>
  );
}
