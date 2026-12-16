import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { BTN, PillFill } from "@/components/landing/ui";

const EVENTS = ["Wedding", "Reception", "Engagement", "Mehendi", "Haldi", "Sangeet"] as const;

const TONES = [
  { id: "formal", label: "Formal" },
  { id: "warm", label: "Warm" },
  { id: "short", label: "Short" },
] as const;

type ToneId = (typeof TONES)[number]["id"];

function buildMessage({
  event,
  tone,
  hosts,
  date,
  venue,
}: {
  event: string;
  tone: ToneId;
  hosts: string;
  date: string;
  venue: string;
}) {
  const who = hosts.trim() || "We";
  const when = date.trim() || "[date]";
  const where = venue.trim() || "[venue]";
  if (tone === "formal") {
    return `${who} request the pleasure of your company at the ${event} on ${when} at ${where}. Please see the details and reply here: [link]`;
  }
  if (tone === "warm") {
    return `${who} would love to have you with us for the ${event} on ${when} at ${where}. The details are here, and you can reply in one tap: [link]`;
  }
  return `${event} · ${when} · ${where}. Details and reply: [link]`;
}

const FIELD =
  "mt-1.5 min-h-12 w-full rounded-xl border border-line bg-paper px-3.5 pt-2.5 pb-2 text-[16px] text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-muted/70 focus:border-maroon/50 focus:shadow-[0_0_0_3px_rgba(107,29,42,0.12)] focus:outline-none";

export function WordingGenerator() {
  const [event, setEvent] = useState<(typeof EVENTS)[number]>("Wedding");
  const [tone, setTone] = useState<ToneId>("warm");
  const [hosts, setHosts] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  const message = useMemo(
    () => buildMessage({ event, tone, hosts, date, venue }),
    [event, tone, hosts, date, venue],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("done");
      window.setTimeout(() => setCopied("idle"), 1600);
    } catch {
      setCopied("failed");
    }
  }

  return (
    <div className="rounded-[1.5rem] bg-cream p-5 ring-1 ring-line sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[15px] text-muted">
          Event
          <select
            className={FIELD}
            value={event}
            onChange={(e) => setEvent(e.target.value as (typeof EVENTS)[number])}
          >
            {EVENTS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className="text-[15px] text-muted">Tone</legend>
          <div className="relative mt-1.5 flex rounded-full bg-paper p-1 ring-1 ring-line">
            <span
              className="absolute top-1 bottom-1 left-1 rounded-full shadow-[0_6px_14px_-8px_rgba(74,18,28,0.8)] transition-transform duration-300 ease-[var(--ease-out-strong)]"
              style={{
                width: `calc((100% - 0.5rem) / ${TONES.length})`,
                transform: `translateX(${TONES.findIndex((t) => t.id === tone) * 100}%)`,
              }}
              aria-hidden="true"
            >
              <PillFill at={tone} />
            </span>
            {TONES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={tone === item.id}
                onClick={() => setTone(item.id)}
                className={`relative z-10 min-h-10 flex-1 rounded-full pt-0.5 text-sm font-medium transition-[color,transform] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.97] ${
                  tone === item.id ? "text-paper" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block text-[15px] text-muted sm:col-span-2">
          From
          <input
            className={FIELD}
            value={hosts}
            onChange={(e) => setHosts(e.target.value)}
            placeholder="The Sharma family"
            autoComplete="off"
          />
        </label>
        <label className="block text-[15px] text-muted">
          Date
          <input
            className={FIELD}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="12 December 2026"
            autoComplete="off"
          />
        </label>
        <label className="block text-[15px] text-muted">
          Venue
          <input
            className={FIELD}
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Kalyana Mandapam, Chennai"
            autoComplete="off"
          />
        </label>
      </div>

      <div className="mt-6 rounded-2xl rounded-tl-md bg-[#e9f6e3] px-4 pt-3 pb-2.5 ring-1 ring-black/5">
        <p className="text-[16px] leading-relaxed text-ink">
          {message}
        </p>
      </div>
      <button
        type="button"
        onClick={copy}
        className={`${BTN} mt-5 bg-maroon px-5 pt-3 pb-2.5 text-paper hover:bg-maroon-deep`}
      >
        {copied === "done" ? (
          <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        {copied === "done" ? "Copied" : "Copy the text"}
      </button>
      {/* One announcement per copy, not on every keystroke in the fields. */}
      <p role="status" className={copied === "failed" ? "mt-3 text-[15px] text-muted" : "sr-only"}>
        {copied === "done" ? "Copied" : copied === "failed" ? "Could not copy. Select the message above and copy it by hand." : ""}
      </p>
    </div>
  );
}
