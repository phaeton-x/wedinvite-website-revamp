import type { MouseEvent, ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { create } from "zustand";
import { appHref, storeForAgent, storeUrl } from "@/lib/store";

type Pick = { campaign: string; medium: string } | null;

const useStorePicker = create<{ pick: Pick; open: (p: NonNullable<Pick>) => void; close: () => void }>(
  (set) => ({
    pick: null,
    open: (pick) => set({ pick }),
    close: () => set({ pick: null }),
  }),
);

/**
 * Every "Get the app" link. A phone goes straight to its own store with the
 * campaign attached; a computer gets a choice of both stores. Without
 * JavaScript the /app redirect does the same job on the server.
 */
export function AppLink({
  campaign,
  medium = "site",
  className,
  tabIndex,
  hidden,
  children,
}: {
  campaign: string;
  medium?: string;
  className?: string;
  tabIndex?: number;
  /** Tucked away off screen: keep it out of the accessibility tree. */
  hidden?: boolean;
  children: ReactNode;
}) {
  const open = useStorePicker((s) => s.open);
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const store = storeForAgent(navigator.userAgent, navigator.maxTouchPoints);
    if (store) window.location.href = storeUrl(store, campaign, medium);
    else open({ campaign, medium });
  };
  return (
    <a href={appHref(campaign, medium)} onClick={onClick} className={className} tabIndex={tabIndex} aria-hidden={hidden || undefined}>
      {children}
    </a>
  );
}

const STORE_BTN =
  "flex min-h-14 items-center gap-3 rounded-2xl bg-ink px-5 py-2.5 text-paper transition-[transform,background-color] duration-200 ease-[var(--ease-out-strong)] hover:bg-maroon-deep active:scale-[0.97]";

const STORE_LIGHT =
  "flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-paper px-5 py-3 text-ink shadow-[0_18px_36px_-20px_rgba(0,0,0,0.6)] transition-[transform,background-color] duration-200 ease-[var(--ease-out-strong)] hover:bg-white active:scale-[0.97]";

export function StoreButtons({ campaign, medium = "site", tone = "dark" }: { campaign: string; medium?: string; tone?: "dark" | "light" }) {
  const btn = tone === "light" ? STORE_LIGHT : STORE_BTN;
  const sub = tone === "light" ? "text-muted" : "text-paper/70";
  return (
    <div className="grid gap-3 sm:grid-cols-2" data-store-buttons>
      <a href={storeUrl("ios", campaign, medium)} className={btn} target="_blank" rel="noopener noreferrer">
        <AppleIcon />
        <span className="text-left leading-tight">
          <span className={`block text-[12px] ${sub}`}>Download on the</span>
          <span className="block text-[17px] font-medium">App Store</span>
        </span>
      </a>
      <a href={storeUrl("android", campaign, medium)} className={btn} target="_blank" rel="noopener noreferrer">
        <PlayIcon />
        <span className="text-left leading-tight">
          <span className={`block text-[12px] ${sub}`}>Get it on</span>
          <span className="block text-[17px] font-medium">Google Play</span>
        </span>
      </a>
    </div>
  );
}

/** Mounted once in the root; opens when a computer clicks any AppLink. */
export function StorePicker() {
  const pick = useStorePicker((s) => s.pick);
  const close = useStorePicker((s) => s.close);
  return (
    <Dialog.Root open={pick !== null} onOpenChange={(o) => !o && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="picker-overlay fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm" />
        <Dialog.Content className="picker-panel fixed top-1/2 left-1/2 z-[71] w-[min(30rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] bg-paper p-7 shadow-[0_40px_80px_-30px_rgba(31,23,20,0.6)] ring-1 ring-line focus:outline-none sm:p-8">
          <Dialog.Title className="font-display text-[2.2rem] leading-none font-[540]">Get WedInvite</Dialog.Title>
          <Dialog.Description className="mt-3 text-[16px] leading-relaxed text-muted">
            The Host app is on iPhone and Android. Open the store for your
            phone, or search for WedInvite there.
          </Dialog.Description>
          <div className="mt-7">{pick ? <StoreButtons campaign={pick.campaign} medium={pick.medium} /> : null}</div>
          <Dialog.Close
            aria-label="Close"
            className="absolute top-4 right-4 grid size-10 place-items-center rounded-full text-muted transition-[background-color,color,transform] duration-150 hover:bg-cream hover:text-ink active:scale-[0.97]"
          >
            <X className="size-5" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M16.37 12.62c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.47.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.39-.92-2.4-3.69ZM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28Z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
      <path fill="#34A853" d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l.1.1 9.7-9.7v-.2L3.7 2.2l-.1.1Z" />
      <path fill="#FBBC04" d="m16.6 15.3-3.2-3.2v-.2l3.2-3.2.1.1 3.8 2.2c1.1.6 1.1 1.6 0 2.2l-3.8 2.2-.1-.1Z" />
      <path fill="#EA4335" d="m16.7 15.2-3.3-3.3-9.8 9.8c.4.4 1 .4 1.7 0l11.4-6.5" />
      <path fill="#4285F4" d="M16.7 8.8 5.3 2.3c-.7-.4-1.3-.3-1.7.1l9.8 9.6 3.3-3.2Z" />
    </svg>
  );
}
