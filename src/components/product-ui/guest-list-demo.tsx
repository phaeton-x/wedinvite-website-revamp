import { SAMPLE_GUESTS } from "@/components/product-ui/data";

export function GuestListDemo() {
  return (
    <div className="app-ui app-ui-compact">
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
        <p className="text-[13px] font-semibold text-ink">Guests</p>
        <span className="pressable rounded-md bg-maroon px-2 py-1 text-[10px] font-medium text-paper">
          <span className="pressable-surface">+ Add guest</span>
        </span>
      </div>
      <div className="app-ui-body space-y-2">
        <p className="text-[11px] text-muted">Showing 150 families</p>
        {SAMPLE_GUESTS.map((guest) => (
          <article
            key={guest.name}
            className="rounded-xl border border-line bg-paper px-2.5 py-2 transition-[background-color,border-color] duration-150 ease-[var(--ease-out)] hover:border-maroon/30 hover:bg-cream"
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[12px] font-semibold text-ink">{guest.name}</p>
              <p className="text-[10px] text-muted">{guest.headcount} guests</p>
            </div>
            <p className="mt-0.5 text-[10px] text-muted">
              {guest.by} · {guest.tag}
            </p>
            <ul className="mt-1.5 space-y-1 rounded-lg bg-cream/80 px-2 py-1.5">
              {guest.statuses.map((row) => (
                <li
                  key={row.event}
                  className="flex items-center justify-between gap-2 text-[10px]"
                >
                  <span className="text-ink">{row.event}</span>
                  <span
                    className={
                      row.state === "Attending"
                        ? "rounded-full bg-yes-bg px-1.5 py-0.5 font-medium text-yes"
                        : "rounded-full bg-[#f7efe4] px-1.5 py-0.5 font-medium text-send"
                    }
                  >
                    {row.state}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
