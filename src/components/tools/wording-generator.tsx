import { useMemo, useState } from "react";

const EVENTS = [
  "Mehendi",
  "Haldi",
  "Sangeet",
  "Wedding",
  "Reception",
  "Engagement",
] as const;

const TONES = [
  { id: "formal", label: "Formal" },
  { id: "warm", label: "Warm" },
  { id: "short", label: "Short WhatsApp" },
] as const;

type ToneId = (typeof TONES)[number]["id"];

function buildMessage(input: {
  event: string;
  tone: ToneId;
  hosts: string;
  date: string;
  venue: string;
}) {
  const hosts = input.hosts.trim() || "We";
  const date = input.date.trim() || "[date]";
  const venue = input.venue.trim() || "[venue]";
  const event = input.event;

  if (input.tone === "formal") {
    return `${hosts} request the pleasure of your company for the ${event} on ${date} at ${venue}. Details and RSVP: [link]`;
  }
  if (input.tone === "warm") {
    return `${hosts} would love you with us for ${event} on ${date} at ${venue}. Details and RSVP are here: [link]`;
  }
  return `${event} on ${date} at ${venue}. RSVP: [link]`;
}

export function WordingGenerator() {
  const [event, setEvent] = useState<(typeof EVENTS)[number]>("Wedding");
  const [tone, setTone] = useState<ToneId>("warm");
  const [hosts, setHosts] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [copied, setCopied] = useState(false);

  const message = useMemo(
    () => buildMessage({ event, tone, hosts, date, venue }),
    [event, tone, hosts, date, venue],
  );

  async function copy() {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="rounded-2xl border border-line bg-cream p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-muted">Event</span>
          <select
            className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5"
            value={event}
            onChange={(e) =>
              setEvent(e.target.value as (typeof EVENTS)[number])
            }
          >
            {EVENTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-muted">Tone</span>
          <select
            className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5"
            value={tone}
            onChange={(e) => setTone(e.target.value as ToneId)}
          >
            {TONES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="text-muted">Hosts / couple</span>
          <input
            className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5"
            value={hosts}
            onChange={(e) => setHosts(e.target.value)}
            placeholder="The Sharma family"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Date</span>
          <input
            className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="12 Dec 2026"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Venue</span>
          <input
            className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2.5"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Chennai"
          />
        </label>
      </div>
      <div className="mt-5 rounded-xl border border-line bg-paper p-4">
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="mt-4 rounded-lg bg-maroon px-4 py-2.5 text-sm font-medium text-paper hover:bg-maroon-deep"
      >
        {copied ? "Copied" : "Copy WhatsApp text"}
      </button>
    </div>
  );
}
