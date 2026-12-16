import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { ArrowRight, BellRing, CalendarHeart, Check, CheckCheck, Clock, MailOpen, Minus, Plus, RotateCcw, Send, X } from "lucide-react";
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
  StoreButtons,
  PillFill,
} from "./ui";
import { Corner, Jaali, Lotus, WaGlyph } from "./festive";

const EVENTS = [
  { id: "wedding", label: "Wedding", attending: 186, waiting: 42, declined: 18, unsent: 24 },
  { id: "reception", label: "Reception", attending: 240, waiting: 61, declined: 12, unsent: 30 },
  { id: "mehendi", label: "Mehendi", attending: 98, waiting: 20, declined: 9, unsent: 15 },
  { id: "sangeet", label: "Sangeet", attending: 120, waiting: 35, declined: 10, unsent: 12 },
] as const;

type EventId = (typeof EVENTS)[number]["id"];

const STEPS = [
  {
    title: "Design the card",
    tab: "Design",
    body: "Pick one of 25 designs, then adjust it for each event.",
    src: "/screens/start.webp",
    alt: "WedInvite app showing the getting started checklist with Design your card first",
  },
  {
    title: "Build the list",
    tab: "Guests",
    body: "Import contacts or upload a file. A Co-Host or a Contributor can add their own guests.",
    src: "/screens/guests.webp",
    alt: "WedInvite guest list showing families and their invitation status for each event",
  },
  {
    title: "Send, then follow up in a tap",
    tab: "Send",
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
];

const PACKS = [
  { price: "249", count: "200", each: "1.25" },
  { price: "499", count: "500", each: "1.00" },
  { price: "999", count: "1,200", each: "0.83" },
];

const REPLIES = [
  { who: "Meena Aunty", initial: "M", status: "Attending", event: "Wedding", tone: "yes" },
  { who: "Ramesh Uncle", initial: "R", status: "Invited", event: "Wedding · Reception", tone: "sent" },
  { who: "Sunita Aunty", initial: "S", status: "Not attending", event: "Reception", tone: "no" },
  { who: "Rohan & Meera", initial: "R", status: "Attending", event: "Sangeet · 2 guests", tone: "yes" },
  { who: "Farah Khan", initial: "F", status: "Invited", event: "Mehendi · Sangeet", tone: "sent" },
  { who: "Vikram Uncle", initial: "V", status: "Attending", event: "Wedding · 3 guests", tone: "yes" },
  { who: "Anjali", initial: "A", status: "Invited", event: "Haldi", tone: "sent" },
  { who: "Joseph & Family", initial: "J", status: "Attending", event: "Reception · 5 guests", tone: "yes" },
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
  const sent = item.tone === "sent";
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
        } ${yes ? "bg-yes-bg text-yes" : sent ? "bg-[#e4f1fa] text-[#1d6fa5]" : "bg-[#f4e6e3] text-no"}`}
      >
        <span className="tick grid size-3.5 -translate-y-px place-items-center rounded-full bg-current">
          {yes ? (
            <Check className="size-2.5 text-paper" strokeWidth={3} aria-hidden="true" />
          ) : sent ? (
            <CheckCheck className="size-2.5 text-paper" strokeWidth={3} aria-hidden="true" />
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
    <section className="relative isolate flex flex-col overflow-hidden bg-wall lg:block lg:min-h-[max(100svh,720px)]">
      <Lotus className="-z-10 bottom-[-15rem] left-[-13rem] hidden size-[38rem] text-brass/[0.24] lg:block" />
      <Lotus className="-z-10 top-[36%] right-[-12rem] size-[26rem] text-brass/[0.2] lg:hidden" />
      <div className={`${WRAP} relative z-10 mt-6 pb-16 sm:mt-8 sm:pb-20 lg:mt-0 lg:pt-[max(8.5rem,17svh)] lg:pb-0`}>
        {/* Phones: headline, then both buttons, so they sit above the fold; the
            description follows. Wider screens keep the usual order. */}
        <div className="flex max-w-[36rem] flex-col sm:block lg:max-w-[min(46rem,54vw)]">
          <h1
            className="enter font-display text-[2.12rem] leading-[0.98] font-[520] min-[400px]:text-[2.45rem] sm:leading-[0.94] tracking-[-0.018em] text-ink sm:text-[4.5rem] lg:text-[clamp(3.6rem,5vw,5.25rem)]"
            style={d(80)}
          >
            Every family gets{" "}
            <em className="font-[500] whitespace-nowrap text-maroon italic">their own</em>{" "}
            wedding invitation, on WhatsApp.
          </h1>
          <p
            className="enter order-3 mt-7 max-w-[31rem] text-[17px] leading-relaxed text-ink/70 sm:text-xl"
            style={d(200)}
          >
            Send each household one invitation with only their events.
            WedInvite tracks RSVPs for every event and lines up follow-ups for
            guests who haven't replied, so you just tap Send.
          </p>
          <div
            className="enter order-2 mt-4 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-3"
            style={d(320)}
          >
            <AppLink campaign="home-hero" className={PRIMARY}>
              Start with 100 free credits
              <ArrowRight className={ARROW} aria-hidden="true" />
            </AppLink>
            <a href="#reminders" className={SECONDARY}>
              See how it works
            </a>
          </div>
          <p className="enter order-4 mt-5 text-sm text-ink/60 sm:mt-6" style={d(420)}>
            By Matrimony.com · First 100 credits free · On Android and iPhone ·
            Guests need no app
          </p>
        </div>
      </div>

      {/* Desktop: the family photograph sits against the same wall as the page. */}
      <div className="absolute right-0 bottom-0 hidden aspect-[16/9] w-[56%] lg:block xl:w-[64%]">
        {/* The photo's own wall, carried up above it: its top row of pixels is
            stretched upward and faded out, so the colour changes gradually above
            the frame and nothing in the photo itself has to fade. */}
        <div className="enter-develop absolute inset-x-0 bottom-full h-[180px] mix-blend-multiply brightness-[1.14] contrast-[1.04]" style={d(0)} aria-hidden="true">
          <div className="wall-extend absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
            <img
              src="/images/family-phone-1000.webp"
              alt=""
              width={1000}
              height={563}
              decoding="async"
              className="-mt-[3px] block w-full"
            />
          </div>
        </div>
        <img
          src="/images/family-phone.webp"
          srcSet="/images/family-phone-1000.webp 1000w, /images/family-phone.webp 2000w"
          sizes="80vw"
          alt="A family on a sofa around a phone, the daughter’s hennaed hand pointing at the screen"
          width={2000}
          height={1125}
          fetchPriority="high"
          decoding="async"
          className="enter-develop wall-photo h-full w-full object-cover object-bottom mix-blend-multiply brightness-[1.14] contrast-[1.04]"
          style={d(0)}
        />
      </div>
      <div
        className="absolute top-[max(8.5rem,17svh)] right-[max(3rem,5vw)] z-10 hidden w-[21rem] flex-col gap-3 lg:flex xl:w-[22rem]"
        aria-hidden="true"
      >
        <ReplyFeed slots={3} step={72} />
      </div>

      {/* Phone and tablet: one composition. The photograph comes first, under the
          header, and dissolves into the wall where the headline begins. */}
      <div className="relative order-first pt-[4.5rem] lg:hidden">
        <img
          src="/images/family-phone-1000.webp"
          srcSet="/images/family-phone-1000.webp 1000w, /images/family-phone.webp 2000w"
          sizes="100vw"
          alt="A family on a sofa around a phone, the daughter’s hennaed hand pointing at the screen"
          width={2000}
          height={1125}
          fetchPriority="high"
          decoding="async"
          className="enter-develop aspect-[16/9] w-full object-cover mix-blend-multiply brightness-[1.14] contrast-[1.04] [mask-image:linear-gradient(to_bottom,#000_86%,transparent_100%)]"
          style={d(0)}
        />
        <div className="absolute right-4 -bottom-4 z-10 w-[min(16.5rem,78%)] sm:right-8 sm:bottom-4" aria-hidden="true">
          <ReplyFeed slots={1} step={58} compact />
        </div>
      </div>
      {/* The wall eases into the page instead of stopping at a line. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-wall to-paper lg:hidden" aria-hidden="true" />
    </section>
  );
}

/*
 * Replies arriving like notifications: a new one slides in on top every couple
 * of seconds, the rest move down and the oldest fades away. Still for anyone
 * who asks for reduced motion, and paused while the tab is hidden.
 */
function ReplyFeed({ slots, step, compact = false }: { slots: number; step: number; compact?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [newest, setNewest] = useState(slots - 1);
  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setNewest((n) => n + 1);
    }, 2600);
    return () => clearInterval(t);
  }, [reduced]);
  // One extra slot holds the card that is leaving.
  const shown = Array.from({ length: slots + 1 }, (_, slot) => newest - slot).filter((seq) => seq >= 0);
  return (
    <div className="relative" style={{ height: (slots - 1) * step + (compact ? 50 : 62) }}>
      {shown.map((seq, slot) => {
        const leaving = slot === slots;
        return (
          <div
            key={seq}
            className="absolute inset-x-0 top-0 transition-[transform,opacity] duration-500 ease-[var(--ease-out-strong)]"
            style={{
              // The leaving card fades where the last one sits instead of sliding on.
              transform: `translateY(${(leaving ? slots - 1 : slot) * step + (leaving ? 10 : 0)}px) scale(${leaving ? 0.94 : 1})`,
              opacity: leaving ? 0 : 1,
            }}
          >
            <Reply item={REPLIES[seq % REPLIES.length]} delay={seq < slots ? 700 + seq * 450 : 0} compact={compact} />
          </div>
        );
      })}
    </div>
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

function Pin({ n, fix = false, small = false }: { n: number; fix?: boolean; small?: boolean }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full pt-px font-caps text-paper shadow-[0_6px_12px_-6px_rgba(31,23,20,0.7)] ring-2 ring-paper ${small ? "size-5 text-[11px]" : "size-6 text-[13px]"} ${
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

/* The family chat with a maroon pin on each problem message. */
function ChatScreen({ small = false }: { small?: boolean }) {
  return (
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
          <Pin n={i + 1} small={small} />
        </span>
      ))}
    </div>
  );
}

/* The same guests in the app, with a green pin where each fix shows. */
function AppPinned({ small = false }: { small?: boolean }) {
  return (
    <div className="relative shrink-0">
      <AppScreen />
      {FIX_PINS.map((p, i) => (
        <span
          key={i}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          aria-hidden="true"
        >
          <Pin n={i + 1} fix small={small} />
        </span>
      ))}
    </div>
  );
}

/*
 * Phones: the two screens side by side at a reduced size, then one list where
 * each row pairs a concern with its fix, so 1 sits next to 1.
 * zoom shrinks the screen and its pins together; the pins stay readable.
 */
const PHONE_ZOOM = 0.58;

/* The title over each side of the comparison, set large in the display face. */
function SideTitle({ fix = false, compact = false }: { fix?: boolean; compact?: boolean }) {
  return (
    <span
      className={`block font-display leading-none font-[560] tracking-[-0.01em] whitespace-nowrap ${
        compact ? "text-[1.15rem]" : "text-[2rem] lg:text-[2.25rem] xl:text-[1.9rem] 2xl:text-[2.15rem]"
      } ${fix ? "text-maroon" : "text-ink/75"}`}
    >
      {fix ? "With WedInvite" : "The usual way"}
    </span>
  );
}

/* A cross or a tick sitting on the corner of each side's card, in the same
   colour as that side's numbered pins: maroon for the usual way, green for
   WedInvite. */
function CornerMark({ fix = false, small = false, className = "" }: { fix?: boolean; small?: boolean; className?: string }) {
  const Icon = fix ? Check : X;
  return (
    <span
      className={`absolute z-10 grid place-items-center rounded-full text-paper shadow-[0_10px_18px_-10px_rgba(31,23,20,0.8)] ring-paper ${small ? "size-9 ring-[3px]" : "size-11 ring-4"} ${
        fix ? "bg-yes" : "bg-maroon"
      } ${className}`}
      aria-hidden="true"
    >
      <Icon className={small ? "size-4" : "size-5"} strokeWidth={3} />
    </span>
  );
}

function PhonePairs() {
  const half = "flex flex-col items-center px-2 pt-4 pb-5";
  return (
    <div className="mt-8 sm:hidden">
      <div className="relative">
      <CornerMark small className="-top-3 -left-2" />
      <CornerMark fix small className="-top-3 -right-2" />
      <div className="grid grid-cols-2 divide-x divide-ink/10 overflow-hidden rounded-[1.75rem] bg-cream ring-1 ring-line">
        <figure className={half}>
          <figcaption className="mb-4">
            <SideTitle compact />
          </figcaption>
          <div style={{ zoom: PHONE_ZOOM }}>
            <ChatScreen />
          </div>
        </figure>
        <figure className={half}>
          <figcaption className="mb-4">
            <SideTitle fix compact />
          </figcaption>
          <div style={{ zoom: PHONE_ZOOM }}>
            <AppPinned />
          </div>
        </figure>
      </div>
      </div>
      <ol className="mt-5">
        {NOTES.map((n, i) => (
          <li key={n.text} className="flex gap-3.5 border-t border-ink/10 py-3.5 first:border-t-0">
            <span className="mt-0.5">
              <Pin n={i + 1} />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[1.05rem] leading-tight font-[500] text-maroon italic">{n.text}</p>
              <p className="mt-1.5 flex items-center gap-2 font-display text-[1.2rem] leading-tight font-[560]">
                <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-yes-bg text-yes">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {FIXES[i]}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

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
    <section className="bg-paper glow-a relative isolate overflow-clip">
      <div className={`${WRAP} py-14 sm:py-20 lg:py-24`}>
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

        <PhonePairs />

        <div className="mt-10 hidden grid-cols-1 gap-5 sm:grid xl:grid-cols-2 xl:gap-6">
          <figure className={`${card} relative bg-wall`}>
            <CornerMark className="-top-4 -left-4" />
            <ChatScreen />
            <figcaption className="w-full">
              <p className="mb-5">
                <SideTitle />
              </p>
              <PairList items={NOTES.map((n) => n.text)} />
            </figcaption>
          </figure>

          <figure className={`${card} relative bg-cream`}>
            <CornerMark fix className="-top-4 -right-4 xl:-left-4 xl:right-auto" />
            <figcaption className="order-2 w-full sm:order-1">
              <p className="mb-5">
                <SideTitle fix />
              </p>
              <PairList items={FIXES} fix />
            </figcaption>
            <div className="order-1 sm:order-2">
              <AppPinned />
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

/* Each step is a short scene. ms is how long each beat holds before the next. */
const SCRIPT: { card: number; ms: number }[] = [
  { card: 0, ms: 700 }, // the Send button is ready
  { card: 0, ms: 450 }, // tapped
  { card: 0, ms: 1900 }, // invitations fly to every household
  { card: 1, ms: 1100 }, // the invitation arrives on the guest's phone
  { card: 1, ms: 1700 }, // the doors open on the card
  { card: 1, ms: 1900 }, // the guest taps Attending
  { card: 2, ms: 900 }, // the follow-up is suggested
  { card: 2, ms: 450 }, // tapped
  { card: 2, ms: 1500 }, // sent; more replies come in
  { card: 2, ms: 450 }, // the day-of reminder is tapped
  { card: 2, ms: 0 }, // sent
];

/* The households in step 1, on a ring around WhatsApp's Send button. */
const HOUSEHOLDS = ["M", "R", "S", "D", "K", "A", "P", "V"].map((initial, i) => {
  const t = (i / 8) * Math.PI * 2 - Math.PI / 2;
  const x = Math.cos(t) * 6.6;
  const y = Math.sin(t) * 5.4;
  return { initial, x, y, len: Math.hypot(x, y), deg: (Math.atan2(y, x) * 180) / Math.PI };
});

const INVITE_CARD = "haveli-courtyard";

/* The stage each step plays on. */
function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[16rem] overflow-hidden rounded-[1.15rem] bg-[radial-gradient(120%_90%_at_50%_100%,#f6e7cf_0%,var(--color-cream)_60%)]">
      {children}
    </div>
  );
}

function SendScene({ beat }: { beat: number }) {
  const tapped = beat >= 1;
  const sent = beat >= 2;
  return (
    <Stage>
      <div className="absolute inset-0 top-3">
        {/* A path to each household draws out from the button. */}
        {HOUSEHOLDS.map((h, i) => (
          <span
            key={`ray-${h.initial}`}
            className="absolute top-1/2 left-1/2 h-0 origin-left border-t border-dashed border-[#25D366]/50 transition-[scale,opacity] duration-500 ease-[var(--ease-out-strong)]"
            style={{
              width: `${h.len - 4.2}rem`,
              transform: `rotate(${h.deg.toFixed(2)}deg) translateX(2.85rem)`,
              scale: sent ? "1 1" : "0 1",
              opacity: sent ? 1 : 0,
              transitionDelay: sent ? `${i * 70}ms` : "0ms",
            }}
            aria-hidden="true"
          />
        ))}
        {HOUSEHOLDS.map((h, i) => (
          <span
            key={h.initial}
            className="absolute top-1/2 left-1/2"
            style={{ transform: `translate(calc(-50% + ${h.x.toFixed(2)}rem), calc(-50% + ${h.y.toFixed(2)}rem))` }}
          >
            <span
              className={`relative grid size-9 place-items-center rounded-full bg-paper font-display text-[15px] font-[600] text-maroon shadow-[0_8px_16px_-10px_rgba(74,18,28,0.6)] ring-1 transition-[box-shadow] duration-300 ${
                sent ? "ring-[#25D366]/70" : "ring-line"
              }`}
              style={{ transitionDelay: sent ? `${620 + i * 70}ms` : "0ms" }}
            >
              {h.initial}
              <span
                className={`absolute -right-1.5 -bottom-1 grid h-4 w-5 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-[opacity,transform] duration-300 ease-[var(--ease-out-strong)] ${
                  sent ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
                style={{ transitionDelay: sent ? `${620 + i * 70}ms` : "0ms" }}
              >
                <CheckCheck className="size-3 text-[#53bdeb]" strokeWidth={2.75} aria-hidden="true" />
              </span>
            </span>
          </span>
        ))}
        {/* The invitation leaves as a WhatsApp message, and lands just short of each household. */}
        {sent &&
          HOUSEHOLDS.map((h, i) => (
            <span
              key={`fly-${h.initial}`}
              className="fly absolute top-1/2 left-1/2"
              style={{ "--x": `${(h.x * 0.6).toFixed(2)}rem`, "--y": `${(h.y * 0.6).toFixed(2)}rem`, animationDelay: `${i * 70}ms` } as CSSProperties}
              aria-hidden="true"
            >
              <WaGlyph className="size-5 drop-shadow-[0_3px_6px_rgba(18,140,126,0.45)]" />
            </span>
          ))}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {tapped && <span key="ripple" className="ripple absolute inset-0 rounded-full bg-[#25D366]/35" aria-hidden="true" />}
          <span
            className={`relative grid size-[4.5rem] place-items-center rounded-full text-white shadow-[0_14px_28px_-12px_rgba(7,94,84,0.75)] transition-[background-color,transform] duration-200 ease-[var(--ease-out-strong)] ${
              sent ? "bg-[#128C7E]" : "bg-[#25D366]"
            } ${beat === 1 ? "scale-90" : "scale-100"}`}
          >
            {sent ? (
              <CheckCheck className="size-7" strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <Send className="size-6 -translate-x-px translate-y-px" fill="currentColor" aria-hidden="true" />
            )}
          </span>
        </span>
      </div>
    </Stage>
  );
}

function OpenScene({ beat }: { beat: number }) {
  const card = cardBySlug(INVITE_CARD)!;
  const arrived = beat >= 0;
  const open = beat >= 1;
  const yes = beat >= 2;
  return (
    <Stage>
      <div className="absolute inset-0 flex items-center justify-center gap-4 px-4 pt-4">
        <div className="relative w-[6.4rem] shrink-0">
          <DoorCard card={card} open={open} />
        </div>
        <div className="flex w-[9.25rem] flex-col gap-2.5">
          <div
            className={`flex items-start gap-2 rounded-2xl rounded-tl-md bg-paper px-3 pt-2.5 pb-2 shadow-[0_10px_20px_-14px_rgba(31,23,20,0.6)] ring-1 ring-line transition-[opacity,transform] duration-500 ease-[var(--ease-out-strong)] ${
              arrived ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            }`}
          >
            <MailOpen className="mt-0.5 size-4 shrink-0 text-maroon" aria-hidden="true" />
            <p className="text-[12.5px] leading-snug text-ink">You are invited to the Wedding</p>
          </div>
          <div className={`grid gap-1.5 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>
            <span
              className={`inline-flex items-center justify-center gap-1.5 rounded-full pt-1.5 pb-1 text-[13px] font-medium transition-[background-color,color,transform] duration-300 ease-[var(--ease-out-strong)] ${
                yes ? "scale-100 bg-yes text-paper" : "bg-paper text-ink ring-1 ring-line"
              }`}
            >
              <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              Attending
            </span>
            <span className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-paper pt-1.5 pb-1 text-[13px] text-muted ring-1 ring-line transition-opacity duration-300 ${yes ? "opacity-40" : ""}`}>
              <X className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
              Not attending
            </span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

function ActionRow({
  icon,
  tone,
  title,
  sub,
  tapped,
  sent,
}: {
  icon: ReactNode;
  tone: string;
  title: string;
  sub: string;
  tapped: boolean;
  sent: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-paper py-2.5 pr-2.5 pl-3 shadow-[0_12px_24px_-18px_rgba(31,23,20,0.6)] ring-1 ring-line">
      <span className={`grid size-10 shrink-0 place-items-center rounded-full ${tone}`}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] leading-tight font-medium text-ink">{title}</span>
        <span className="mt-0.5 block text-[12.5px] leading-tight text-muted">{sub}</span>
      </span>
      <span className="relative">
        {tapped && !sent && <span className="ripple absolute inset-0 rounded-full bg-maroon/30" aria-hidden="true" />}
        <span
          className={`relative inline-flex min-w-[4.6rem] items-center justify-center gap-1 rounded-full px-3 pt-1.5 pb-1 text-[13px] font-medium text-paper transition-[background-color,transform] duration-200 ease-[var(--ease-out-strong)] ${
            sent ? "bg-yes" : "bg-maroon"
          } ${tapped && !sent ? "scale-90" : "scale-100"}`}
        >
          {sent ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : <Send className="size-3.5" aria-hidden="true" />}
          {sent ? "Sent" : "Send"}
        </span>
      </span>
    </div>
  );
}

function RemindScene({ beat }: { beat: number }) {
  return (
    <Stage>
      <div className="absolute inset-0 flex flex-col justify-center gap-3 px-3.5 pt-4">
        <ActionRow
          icon={<BellRing className="size-[18px]" aria-hidden="true" />}
          tone="bg-wait/10 text-wait"
          title="106 have not replied"
          sub="Follow-up ready to send"
          tapped={beat >= 1}
          sent={beat >= 2}
        />
        <ActionRow
          icon={<CalendarHeart className="size-[18px]" aria-hidden="true" />}
          tone="bg-maroon/10 text-maroon"
          title="The Wedding is today"
          sub="Remind the 186 attending"
          tapped={beat >= 3}
          sent={beat >= 4}
        />
      </div>
    </Stage>
  );
}

type FlowStep = { badge: string; title: string; text: string };

const FLOW: FlowStep[] = [
  {
    badge: "You tap Send once",
    title: "Send to everyone",
    text: "Every household gets its own invitation on WhatsApp, listing only their events.",
  },
  {
    badge: "What your guests see",
    title: "Personalised cards",
    text: "Guests tap the link and see your invitation card with the date, venue and only the events they are invited to. They reply for each event. No app, no login.",
  },
  {
    badge: "Suggested by WedInvite",
    title: "Follow up, then remind",
    text: "A follow-up for anyone who has not replied, and a reminder on the day for everyone attending. One tap each.",
  },
];

function FlowCard({ step, i, beat }: { step: FlowStep; i: number; beat: number }) {
  const on = beat >= 0;
  const sent = useTween(i === 0 && beat >= 2 ? TOTAL : 0, 1300);
  const replied = useTween(i === 1 && beat >= 2 ? 140 : i === 2 && beat >= 2 ? 64 : 0, 1300);
  const foot =
    i === 0 ? (
      <>Sent to <span className="num font-medium text-ink">{sent}</span> guests</>
    ) : i === 1 ? (
      <><span className="num font-medium text-ink">{replied}</span> replied</>
    ) : (
      <><span className="num font-medium text-ink">{replied}</span> more replied{beat >= 4 ? " · reminder sent" : ""}</>
    );
  return (
    <div className="seq-item flex h-full flex-col rounded-[1.5rem] bg-paper p-3.5 shadow-[0_24px_48px_-36px_rgba(74,18,28,0.5)] ring-1 ring-line" data-on={on}>
      {i === 0 ? <SendScene beat={beat} /> : i === 1 ? <OpenScene beat={beat} /> : <RemindScene beat={beat} />}
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1">
        <p className="text-[12.5px] font-medium tracking-[0.01em] text-muted">{step.badge}</p>
        <h3 className="mt-1.5 flex items-baseline gap-2.5 font-display text-[1.6rem] leading-[1.05] font-[560]">
          <span className="num font-caps text-lg text-maroon">{i + 1}</span>
          {step.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">{step.text}</p>
        <p className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[13.5px] text-muted">
          <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-yes-bg text-yes">
            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{foot}</span>
        </p>
      </div>
    </div>
  );
}

/* The USP, told as one wedding: send once, guests open the card, then one tap to follow up and remind. */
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
    if (pos >= SCRIPT.length - 1) {
      const again = window.setTimeout(replay, 4000);
      return () => clearTimeout(again);
    }
    const wait = pos < 0 ? 400 : SCRIPT[pos].ms;
    const t = window.setTimeout(() => setPos((p) => p + 1), wait);
    return () => clearTimeout(t);
  }, [seen, reduced, pos]);

  // How far each card has got: -1 before it starts, then 0, 1, 2…
  const beatFor = (card: number) => {
    let n = -1;
    for (let k = 0; k <= pos; k++) if (SCRIPT[k].card === card) n++;
    return n;
  };

  const repliedTotal = (beatFor(1) >= 2 ? 140 : 0) + (beatFor(2) >= 2 ? 64 : 0);

  // Phones: one card at a time. The row slides to each step as it starts to
  // play, and can still be swiped by hand.
  const rowRef = useRef<HTMLOListElement | null>(null);
  const [shown, setShown] = useState(0);
  const playing = pos >= 0 ? SCRIPT[pos].card : 0;
  const slideTo = (i: number) => {
    const row = rowRef.current;
    const li = row?.children[i] as HTMLElement | undefined;
    if (!row || !li || window.matchMedia("(min-width: 1024px)").matches) return;
    row.scrollTo({ left: li.offsetLeft - (row.children[0] as HTMLElement).offsetLeft, behavior: reduced ? "auto" : "smooth" });
  };
  useEffect(() => {
    slideTo(playing);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, run]);
  const onRowScroll = () => {
    const row = rowRef.current;
    if (!row) return;
    setShown(Math.round(row.scrollLeft / Math.max(1, row.clientWidth)));
  };

  return (
    <section id="reminders" className="scroll-mt-16 bg-cream glow-b relative isolate overflow-clip">
      <Lotus className="-z-10 top-40 -left-64 size-[44rem] text-brass/[0.19]" />
      <div className={`${WRAP} py-14 sm:py-20`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className={`${H2} lg:col-span-7 lg:text-[3.4rem]`}>
            Stop worrying about sending every invite and{" "}
            <em className="font-[500] text-maroon italic">chasing every reply</em>.
          </h2>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-relaxed text-muted">
              Tap Send once and every household gets its own invitation card.
              WedInvite keeps track of who has not replied and lines up the
              follow-up and the reminder on the day. Each is one tap. Sample
              numbers for the Wedding, the same as the event counts below.
            </p>
            <div className="mt-5 hidden lg:block">
              <RepliedPanel key={run} value={repliedTotal} reduced={reduced} onReplay={replay} />
            </div>
          </div>
        </div>

        {/* Phones: the counter rides along under the header while the cards play. */}
        <div className="sticky top-[4.75rem] z-20 mt-6 rounded-2xl shadow-[0_14px_28px_-18px_rgba(74,18,28,0.55)] lg:hidden">
          <RepliedPanel key={`m${run}`} value={repliedTotal} reduced={reduced} onReplay={replay} />
        </div>

        <div ref={ref} className="mt-8 lg:mt-8">
          <ol
            ref={rowRef}
            onScroll={onRowScroll}
            className="relative -my-4 flex snap-x snap-mandatory gap-4 overflow-x-auto py-4 [scrollbar-width:none] lg:my-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:py-0 [&::-webkit-scrollbar]:hidden"
          >
            {FLOW.map((f, i) => (
              <li key={`${f.title}-${run}`} className="relative w-full shrink-0 snap-center lg:w-auto">
                <FlowCard step={f} i={i} beat={beatFor(i)} />
                {i < FLOW.length - 1 && (
                  <span
                    className="absolute top-[8.9rem] -right-[1.45rem] z-10 hidden size-7 place-items-center rounded-full bg-cream text-maroon lg:grid"
                    aria-hidden="true"
                  >
                    <ArrowRight className="size-4" strokeWidth={2.25} />
                  </span>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-5 flex items-center justify-center gap-2 lg:hidden">
            {FLOW.map((f, i) => (
              <button
                key={f.title}
                type="button"
                onClick={() => slideTo(i)}
                aria-label={`Step ${i + 1}: ${f.title}`}
                aria-current={shown === i ? "step" : undefined}
                className="grid h-11 min-w-8 place-items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-out-strong)] ${
                    shown === i ? "w-6 bg-maroon" : "w-2 bg-maroon/25"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RepliedPanel({ value, reduced, onReplay }: { value: number; reduced: boolean; onReplay: () => void }) {
  const replied = useTween(value, 1300);
  return (
    <div className="rounded-2xl bg-paper px-4 pt-3 pb-3.5 ring-1 ring-line">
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
            className="-my-1 -mr-2.5 grid size-11 shrink-0 place-items-center rounded-full text-maroon transition-[background-color,transform] duration-150 hover:bg-cream active:scale-[0.97]"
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
    <section id="designs" className="bg-paper glow-a relative isolate overflow-clip">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-7`}>
            Invitation cards that open like doors.
          </h2>
          <div className="lg:col-span-5">
            <p className={`${LEAD} max-w-md`}>
              {CARDS.length} designs, from temple gopurams and haveli courtyards
              to beach mandaps and gold-foil paper, for Hindu, Muslim, Sikh, Jain
              and Christian weddings across India. Pick one and adjust it for
              each event.
            </p>
          </div>
        </div>
        <p className="mt-8 text-muted lg:hidden">Tap a card to open it.</p>
        <div
          ref={ref}
          className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:mt-16 lg:grid-cols-6"
        >
          {picks.map((card, i) => (
            <div key={card.slug} className={i >= 4 ? "hidden sm:block" : ""}>
              <DoorCard card={card} open={i === 0 && demo} />
              <p className="mt-3 font-display text-[1.35rem] leading-tight font-[600]">{card.name}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <p className="hidden text-muted lg:block">Hover a card to open it.</p>
          <a href="/designs" className={SECONDARY}>
            See all {CARDS.length} card designs
            <ArrowRight className={ARROW} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

const STEP_MS = 4500;

function Steps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();
  // Phones and tablets: the tabs move on by themselves while the section is in
  // view, until the visitor picks one.
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const auto = inView && !held && !reduced;
  useEffect(() => {
    if (!auto || window.matchMedia("(min-width: 1024px)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, active]);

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
    <section id="work" className="bg-cream glow-b relative isolate overflow-clip">
      <Lotus className="-z-10 top-24 -left-60 size-[40rem] text-brass/[0.18]" />
      <div className={`${WRAP} grid grid-cols-1 gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
        <div className="lg:col-span-6">
          <h2 className={`${H2} max-w-md`}>Three steps, then you only tap Send.</h2>
          {/* Phones and tablets: tabs switch one phone instead of three tall ones. */}
          <div ref={tabsRef} className="mt-8 lg:hidden">
            <div role="tablist" aria-label="Steps" className="relative grid grid-cols-3 gap-1 rounded-full bg-paper p-1 ring-1 ring-line">
              <span
                className="absolute top-1 bottom-1 left-1 w-[calc((100%-1rem)/3)] rounded-full shadow-[0_6px_14px_-8px_rgba(74,18,28,0.8)] transition-transform duration-300 ease-[var(--ease-out-strong)]"
                style={{ transform: `translateX(calc(${active} * (100% + 0.25rem)))` }}
                aria-hidden="true"
              >
                <PillFill at={active} />
              </span>
              {STEPS.map((step, i) => (
                <button
                  key={step.tab}
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="step-panel"
                  onClick={() => {
                    setHeld(true);
                    setActive(i);
                  }}
                  className={`relative z-10 min-h-11 overflow-hidden rounded-full pt-0.5 text-[15px] font-medium transition-[color,transform] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.97] ${
                    active === i ? "text-paper" : "text-muted"
                  }`}
                >
                  <span className="num font-caps mr-1">{i + 1}</span> {step.tab}
                  {auto && active === i && (
                    <span
                      key={active}
                      className="tab-timer absolute inset-x-5 bottom-1.5 h-0.5 origin-left rounded-full bg-paper/60"
                      style={{ animationDuration: `${STEP_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
            <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="mt-6">
              <div className="relative mx-auto w-56 sm:w-60">
                <Phone src={STEPS[0].src} alt="" className="invisible" />
                {STEPS.map((step, i) => (
                  <Phone
                    key={step.src}
                    src={step.src}
                    alt={active === i ? step.alt : ""}
                    className={`absolute inset-0 transition-opacity duration-300 ease-[var(--ease-out-strong)] ${
                      active === i ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-8">
                <h3 className="font-display text-[2rem] leading-tight font-[540]">{STEPS[active].title}</h3>
                <p className="mt-2 max-w-md text-lg leading-relaxed text-muted">{STEPS[active].body}</p>
              </div>
            </div>
          </div>

          <ol className="mt-16 hidden lg:block lg:pb-[26vh]">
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

/* The invitation as the guest sees it: a chat from WedInvite on WhatsApp. */
function WaPhone() {
  return (
    <div
      className="relative z-10 mx-auto -mt-28 w-[16.5rem] sm:mr-6 sm:-mt-36 lg:absolute lg:right-[-2.5rem] lg:bottom-[-5rem] lg:mt-0 lg:mr-0"
      role="img"
      aria-label="A WhatsApp chat from WedInvite: Dear Rohan and Meera, Priya and Ajay joyfully invite you to celebrate their wedding union, with a View Invitation button"
    >
      <div className="overflow-hidden rounded-[2.1rem] border-[7px] border-ink bg-[#efeae2] shadow-[0_40px_60px_-30px_rgba(31,23,20,0.6)]">
        <div className="flex items-center gap-2 bg-[#008069] px-3 pt-3 pb-2.5 text-white">
          <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-paper">
            <img src="/logo-mark.webp" alt="" width={32} height={32} className="size-6 object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block text-[14px] leading-tight font-medium">WedInvite</span>
            <span className="block text-[11px] leading-tight text-white/80">Business account</span>
          </span>
        </div>
        <div className="space-y-1.5 px-2.5 pt-2.5 pb-3">
          <p className="mx-auto w-fit rounded-md bg-white/90 px-2 pt-0.5 text-[11px] text-[#54656f] shadow-sm">Today</p>
          <div className="mr-5 rounded-lg rounded-tl-none bg-white p-1 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
            <p className="px-1.5 pt-1 text-[13.5px] leading-snug text-[#111b21]">
              Dear{" "}
              <mark className="rounded-[4px] bg-[#fdf0c4] px-1 py-px font-semibold text-[#111b21] shadow-[inset_0_-2px_0_#f2d27a]">
                Rohan &amp; Meera
              </mark>,
              <br />
              Priya &amp; Ajay joyfully invite you to celebrate their wedding
              union. You are warmly invited to: Wedding · Reception.
            </p>
            <p className="px-1.5 pb-0.5 text-right text-[11px] text-[#667781]">10:42</p>
          </div>
          <p className="mr-5 rounded-lg bg-white py-1.5 text-center text-[13.5px] font-medium text-[#027eb5] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
            View Invitation
          </p>
        </div>
      </div>
    </div>
  );
}

function Guests() {
  return (
    <section className="bg-paper">
      <div className={`${WRAP} grid grid-cols-1 items-center gap-10 py-16 sm:gap-12 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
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
          <WaPhone />
        </div>
        <div className="lg:col-span-5">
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
            className="absolute top-1 bottom-1 left-0 rounded-full shadow-[0_6px_14px_-8px_rgba(74,18,28,0.8)] transition-[transform,width] duration-300 ease-[var(--ease-out-strong)]"
            style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
            aria-hidden="true"
          >
            <PillFill at={id} />
          </span>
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
    <section id="counts" className="relative isolate overflow-hidden bg-maroon-deep text-paper">
      <Jaali className="inset-y-0 right-0 z-0 h-full w-full text-[#d8b360]/[0.26]" />
      <div
        className="pointer-events-none absolute -top-1/3 -left-1/4 aspect-square w-[70%] rounded-full bg-maroon/60 blur-[120px]"
        aria-hidden="true"
      />
      <div className={`${WRAP} relative grid grid-cols-1 items-center gap-10 py-16 sm:gap-12 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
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
    <section id="roles" className="bg-cream glow-a relative isolate overflow-clip">
      <div className={`${WRAP} py-16 sm:py-24 lg:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-7`}>
            One shared guest list. Every relative adds their own guests.
          </h2>
          <p className={`${LEAD} max-w-md lg:col-span-5`}>
            Parents, siblings and relatives can add their own guests and see
            their replies, all in one list with no duplicate copies. The Host
            owns the celebration, a Co-Host can also share an invite code, and a
            Contributor sees RSVPs only for the guests they added.
          </p>
        </div>
        <div className="mt-10 overflow-x-auto rounded-[1.75rem] sm:mt-14 bg-paper shadow-[0_30px_60px_-44px_rgba(74,18,28,0.5)] ring-1 ring-line">
          <table className="w-full text-left">
            <caption className="sr-only">What each role can do</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-5 pr-1.5 pl-4 text-sm font-medium text-muted sm:px-8 sm:py-6">
                  Can they
                </th>
                {["Host", "Co-Host", "Contributor"].map((r) => (
                  <th
                    key={r}
                    scope="col"
                    className="px-1.5 py-5 font-display text-[15px] last:pr-4 font-[600] whitespace-nowrap sm:px-6 sm:py-6 sm:text-[1.5rem]"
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
                  <th scope="row" className="py-4 pr-1.5 pl-4 text-[13.5px] leading-snug font-normal sm:px-8 sm:py-5 sm:text-base">
                    {row.label}
                  </th>
                  {[row.host, row.co, row.contrib].map((cell, i) => (
                    <td key={i} className="px-1.5 py-4 text-[12.5px] last:pr-4 whitespace-nowrap sm:px-6 sm:py-5 sm:text-[15px]">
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
    <section id="pricing" className="bg-paper glow-b relative isolate overflow-clip">
      <div className={`${WRAP} py-16 sm:py-20 lg:py-24`}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-5`}>100 credits to start.</h2>
          <p className="text-base leading-relaxed text-muted sm:text-[17px] lg:col-span-7">
            1 credit = 1 WhatsApp message to a household, including
            invitations, follow-ups and reminders. A credit is used only when
            the message is delivered. Free credits are used first. Credits
            belong to that celebration and do not move to the next one.
            Credits for a celebration expire 30 days after that celebration is archived.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-4">
          <div className="relative flex min-h-36 flex-col justify-between gap-6 overflow-hidden rounded-[1.5rem] bg-maroon p-5 text-paper sm:p-6">
            <Lotus className="-top-16 -right-16 size-44 text-[#d8b360]/45" />
            <p className={`${CAPS} text-paper/80`}>Free</p>
            <p className="num font-display text-[3.1rem] leading-none font-[520] sm:text-[3.4rem]">
              100
              <span className="ml-2 font-sans text-sm font-normal text-paper/80">credits</span>
            </p>
          </div>
          {PACKS.map((pack) => (
            <div key={pack.price} className="flex min-h-36 flex-col justify-between gap-6 rounded-[1.5rem] bg-cream p-5 sm:p-6">
              <p className={`${CAPS} text-muted`}>
                {pack.count} credits
              </p>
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
          className="group flex min-h-16 w-full items-center justify-between gap-3 py-5 text-left text-[17px] leading-snug font-medium sm:gap-6 sm:text-lg transition-colors duration-150 hover:text-maroon"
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
      <div className={`${WRAP} py-16 sm:py-24 lg:py-36`}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`${H2} lg:col-span-7`}>Guides for the guest list and the replies.</h2>
          <p className={`${LEAD} max-w-md lg:col-span-5`}>
            Invitation messages for every function, who to invite to what, and
            free templates for the list and the RSVPs.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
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
    <section className="relative isolate overflow-hidden bg-maroon-deep text-paper">
      <Corner className="-z-10 top-3 left-3 size-44 text-[#d8b360]/45 sm:size-64 lg:size-80" />
      <Corner className="-z-10 right-3 bottom-3 size-44 rotate-180 text-[#d8b360]/45 sm:size-64 lg:size-80" />
      <Lotus className="-z-10 top-1/2 left-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 text-[#d8b360]/[0.07]" />
      <div className={`${WRAP} flex flex-col items-center py-20 text-center sm:py-28`}>
        <h2 className="font-display text-[3rem] leading-[0.98] font-[540] tracking-[-0.012em] sm:text-[4.2rem]">
          Download WedInvite now.
        </h2>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-paper/75">
          On iPhone and Android. Each celebration starts with 100 free credits.
        </p>
        <div className="mt-9 w-full max-w-[30rem]">
          <StoreButtons campaign="home-closing" tone="light" />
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

        <section id="questions" className="bg-cream glow-a relative isolate overflow-clip">
        <Lotus className="-z-10 -top-44 -right-44 size-[34rem] text-brass/[0.18]" />
          <div className={`${WRAP} grid grid-cols-1 gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-36`}>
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
