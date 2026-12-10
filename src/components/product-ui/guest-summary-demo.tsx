import { useState } from "react";
import {
  FUNCTION_ORDER,
  FUNCTION_STATS,
  type FunctionId,
} from "@/components/product-ui/data";
import { RolledStat } from "@/components/product-ui/rolled-stat";

export function GuestSummaryDemo({ compact = false }: { compact?: boolean }) {
  const [fn, setFn] = useState<FunctionId>("wedding");
  const stats = FUNCTION_STATS[fn];

  return (
    <div className={`app-ui ${compact ? "app-ui-compact" : ""}`}>
      <header className="app-ui-header">
        <div>
          <p className="text-[13px] font-semibold text-paper">
            Yogeswaran &amp; Mahalakshmi
          </p>
          <p className="mt-0.5 text-[11px] text-paper/75">
            Host · 07 June 2026 · 82 days to go
          </p>
        </div>
      </header>

      <div className="app-ui-body">
        <div className="flex items-center justify-between rounded-lg border border-[#e8d9a8] bg-paper px-2.5 py-2">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#1b5740] px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-paper uppercase">
              Free
            </span>
            <span className="text-[11px] text-ink">
              <RolledStat value={100} /> / 100 credits left
            </span>
          </div>
          <span className="pressable rounded-md bg-maroon px-2.5 py-1 text-[11px] font-medium text-paper">
            <span className="pressable-surface">Upgrade</span>
          </span>
        </div>

        <div className="mt-3">
          <p className="text-[13px] font-semibold text-ink">Guest summary</p>
          <div
            className="mt-2 flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Function"
          >
            {FUNCTION_ORDER.map((id) => {
              const on = id === fn;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFn(id)}
                  className={
                    on
                      ? "pressable rounded-full border border-maroon bg-paper px-2.5 py-1 text-[11px] font-medium text-maroon"
                      : "pressable rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] text-muted hover:border-maroon/40 hover:text-ink"
                  }
                >
                  <span className="pressable-surface">
                    {FUNCTION_STATS[id].label}
                  </span>
                </button>
              );
            })}
          </div>

          <div key={fn} className="stat-swap mt-2.5 space-y-2">
            <div className="rounded-xl bg-[#efe8f8] px-3 py-2.5">
              <p className="text-[12px] font-semibold text-ink">
                <RolledStat value={stats.invites} /> total invites
              </p>
              <p className="text-[11px] text-muted">
                <RolledStat value={stats.guests} /> expected guests
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <StatusTile
                label="Attending"
                invites={stats.attending}
                tone="yes"
              />
              <StatusTile
                label="Not attending"
                invites={stats.declined}
                tone="no"
              />
              <StatusTile
                label="Awaiting reply"
                invites={stats.awaiting}
                tone="wait"
              />
              <StatusTile
                label="Yet to send"
                invites={stats.unsent}
                tone="send"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusTile({
  label,
  invites,
  tone,
}: {
  label: string;
  invites: number;
  tone: "yes" | "no" | "wait" | "send";
}) {
  const tones = {
    yes: "bg-yes-bg text-yes",
    no: "bg-no-bg text-no",
    wait: "bg-wait-bg text-wait",
    send: "bg-[#f7efe4] text-send",
  } as const;

  return (
    <div className={`rounded-xl px-2.5 py-2 ${tones[tone]}`}>
      <p className="text-[10px] font-medium opacity-80">{label}</p>
      <p className="mt-0.5 text-[15px] font-semibold text-ink">
        <RolledStat value={invites} />{" "}
        <span className="text-[10px] font-medium text-muted">invites</span>
      </p>
    </div>
  );
}
