import { Bell, MessageCircle, Send } from "lucide-react";

export function InvitesDemo() {
  return (
    <div className="app-ui app-ui-compact">
      <div className="border-b border-line px-3 py-2.5">
        <p className="text-[13px] font-semibold text-ink">Invites</p>
        <div className="mt-2 flex gap-4 text-[11px]">
          <span className="border-b-2 border-maroon pb-1 font-medium text-maroon">
            Invites
          </span>
          <span className="pb-1 text-muted">Design</span>
        </div>
      </div>
      <div className="app-ui-body space-y-2.5">
        <div className="rounded-xl border border-line bg-paper p-2.5">
          <div className="flex flex-wrap gap-1.5">
            <span className="rounded-full border border-line px-2 py-0.5 text-[10px] text-muted">
              Reception (150)
            </span>
            <span className="rounded-full border border-maroon px-2 py-0.5 text-[10px] font-medium text-maroon">
              Wedding (350)
            </span>
            <span className="rounded-full border border-line px-2 py-0.5 text-[10px] text-muted">
              Engagement (248)
            </span>
          </div>
          <div className="mt-2 rounded-lg bg-[#efe8f8] px-2.5 py-2">
            <p className="text-[12px] font-semibold text-ink">350 total invites</p>
            <p className="text-[10px] text-muted">565 expected guests</p>
          </div>
          <button
            type="button"
            className="pressable mt-2.5 flex w-full items-center justify-center rounded-lg bg-maroon py-2 text-[12px] font-medium text-paper hover:bg-maroon-deep"
          >
            <span className="pressable-surface">
              <MessageCircle className="size-3.5" aria-hidden />
              Compose message
            </span>
          </button>
        </div>

        <button
          type="button"
          className="pressable flex w-full items-center gap-2.5 rounded-xl border border-line bg-paper px-2.5 py-2 text-left hover:border-maroon/30 hover:bg-cream"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e8f0fa] text-wait">
            <Send className="size-3.5" aria-hidden />
          </span>
          <span className="min-w-0 text-left">
            <span className="pressable-surface block text-[12px] font-medium text-ink">
              Send invitations
            </span>
            <span className="mt-0.5 block text-[10px] text-muted">
              150 guests · Tap to send
            </span>
          </span>
        </button>

        <button
          type="button"
          className="pressable flex w-full items-center gap-2.5 rounded-xl border border-line bg-paper px-2.5 py-2 text-left hover:border-maroon/30 hover:bg-cream"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f7efe4] text-send">
            <Bell className="size-3.5" aria-hidden />
          </span>
          <span className="min-w-0 text-left">
            <span className="pressable-surface block text-[12px] font-medium text-ink">
              Send reminder
            </span>
            <span className="mt-0.5 block text-[10px] text-muted">
              80 guests · Follow up now
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
