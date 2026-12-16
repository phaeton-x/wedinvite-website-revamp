import { useEffect, useState, useRef } from "react";
import type { CSSProperties } from "react";
import type { CardDesign } from "@/lib/cards";
import * as Dialog from "@radix-ui/react-dialog";
import { AppLink, StoreButtons } from "./app-link";

export { AppLink, StoreButtons } from "./app-link";

/* One set of page edges for every section. */
export const WRAP = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";

/* One button family. Press feedback on every button; hover only where a pointer hovers. */
export const BTN =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[var(--ease-out-strong)] active:scale-[0.97] active:duration-100";
export const PRIMARY = `${BTN} bg-maroon px-6 pt-3 pb-2.5 text-paper shadow-[0_10px_24px_-12px_rgba(74,18,28,0.7)] hover:bg-maroon-deep hover:shadow-[0_14px_28px_-12px_rgba(74,18,28,0.75)]`;
export const SECONDARY = `${BTN} border border-ink/15 bg-paper/60 px-6 pt-3 pb-2.5 text-ink backdrop-blur-sm hover:border-maroon/40 hover:bg-paper`;
export const ARROW =
  "size-4 -translate-y-px transition-transform duration-200 ease-[var(--ease-out-strong)] group-hover/btn:translate-x-0.5";

export const H2 =
  "font-display text-[2.7rem] leading-[0.98] font-[520] tracking-[-0.012em] sm:text-[3.5rem] lg:text-[4.1rem]";
export const LEAD = "text-lg leading-relaxed text-muted";
export const CAPS = "font-caps text-[13px] tracking-[0.14em]";

export const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;


export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/logo-mark.webp" alt="" width={132} height={114} className="h-8 w-auto" />
      <span className="font-display text-[1.7rem] leading-none font-[600] tracking-[-0.01em] text-maroon">
        WedInvite
      </span>
    </span>
  );
}

const NAV = [
  ["/#reminders", "Reminders"],
  ["/#work", "How it works"],
  ["/designs", "Card designs"],
  ["/#pricing", "Pricing"],
  ["/#questions", "Questions"],
  ["/blog", "Blog"],
] as const;

const LEGAL = [
  ["/privacy-policy", "Privacy policy"],
  ["/terms-and-conditions", "Terms and conditions"],
] as const;

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const filled = solid || scrolled || menu;

  return (
    <>
      <a
        href="#top"
        className="sr-only z-[60] rounded-lg bg-maroon px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-[var(--ease-out-strong)] ${
          filled
            ? "frost border-[#d8c8b2]"
            : "border-transparent max-lg:frost max-lg:border-[#d8c8b2]"
        }`}
      >
        <div className={`${WRAP} flex h-[4.5rem] items-center justify-between gap-6`}>
          <a href="/" className="py-2" aria-label="WedInvite home">
            <Logo />
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 text-[15px] text-ink/70">
            {NAV.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="relative hidden rounded-full px-3.5 py-2.5 transition-colors duration-150 hover:text-ink lg:inline-block"
              >
                {label}
              </a>
            ))}
            <AppLink
              campaign="header"
              className={`${BTN} header-cta ml-3 min-h-11 bg-maroon px-5 pt-0.5 text-sm text-paper hover:bg-maroon-deep`}
            >
              Get the app
            </AppLink>
            <MobileMenu open={menu} onOpenChange={setMenu} />
          </nav>
        </div>
      </header>
    </>
  );
}

/** Phones and tablets: a sheet under the header with every link and both stores. */
function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative -mr-2 ml-1 grid size-11 place-items-center rounded-full text-ink transition-[background-color,transform] duration-150 hover:bg-cream active:scale-[0.94] lg:hidden"
      >
        <span className="relative block h-3.5 w-5" aria-hidden="true">
          <span
            className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-[top,transform] duration-300 ease-[var(--ease-out-strong)] ${
              open ? "top-[6px] rotate-45" : "top-[2px]"
            }`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-[top,transform] duration-300 ease-[var(--ease-out-strong)] ${
              open ? "top-[6px] -rotate-45" : "top-[10px]"
            }`}
          />
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="menu-sheet fixed inset-x-0 top-[4.5rem] bottom-0 z-[45] overflow-y-auto bg-paper focus:outline-none lg:hidden"
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className={`${WRAP} flex min-h-full flex-col pt-4 pb-[max(2rem,env(safe-area-inset-bottom))]`}>
            <nav aria-label="Menu">
              <ul className="border-t border-line">
                {NAV.map(([href, label], i) => (
                  <li key={href} className="menu-item border-b border-line" style={{ ["--i" as string]: i }}>
                    <a
                      href={href}
                      onClick={() => onOpenChange(false)}
                      className="flex min-h-16 items-center justify-between font-display text-[1.9rem] leading-none font-[540] transition-colors duration-150 active:text-maroon"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="menu-item mt-8" style={{ ["--i" as string]: NAV.length }}>
              <StoreButtons campaign="mobile-menu" />
            </div>
            <ul className="menu-item mt-auto flex flex-wrap gap-x-6 pt-10 text-sm text-muted" style={{ ["--i" as string]: NAV.length + 1 }}>
              {LEGAL.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="inline-block py-2 underline decoration-ink/20 underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const FOOTER_LINKS = [
  ["/designs", "Card designs"],
  ["/blog", "Blog"],
  ["/tools/wedding-guest-list-template", "Guest list template"],
  ["mailto:support@wedinvite.com", "support@wedinvite.com"],
] as const;

const FOOTER_LINK =
  "inline-block py-2.5 underline decoration-ink/20 underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:text-ink hover:decoration-maroon";

export function SiteFooter() {
  return (
    <footer className="bg-paper pb-24 md:pb-0">
      <div className={`${WRAP} border-t border-line py-10 text-sm text-muted`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-mark.webp" alt="" width={132} height={114} className="h-7 w-auto" loading="lazy" />
            <p>WedInvite by Matrimony.com Limited</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6">
            {FOOTER_LINKS.map(([href, label]) => (
              <a key={href} className={FOOTER_LINK} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-4 flex flex-col gap-1 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Matrimony.com Limited. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {LEGAL.map(([href, label]) => (
              <a key={href} className={FOOTER_LINK} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

/**
 * Phones: the one app button that follows the reader. It shows once the hero
 * is passed and steps aside whenever another app button is on screen, so there
 * is only ever one. While it shows, the header's button hides (see .header-cta).
 */
export function MobileBar({ campaign = "mobile-bar" }: { campaign?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [otherCta, setOtherCta] = useState(false);
  const show = scrolled && !otherCta;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 640);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setOtherCta(visible.size > 0);
    });
    document
      .querySelectorAll('main a[href^="/app"], main [data-store-buttons]')
      .forEach((el) => !el.closest("[data-mobile-bar]") && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.bar = show ? "on" : "off";
    return () => {
      delete document.documentElement.dataset.bar;
    };
  }, [show]);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/90 px-5 pt-3 backdrop-blur-xl transition-transform duration-300 ease-[var(--ease-out-strong)] md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      data-mobile-bar
    >
      <AppLink campaign={campaign} className={`${PRIMARY} w-full`} tabIndex={show ? 0 : -1} hidden={!show}>
        Start with 100 free credits
      </AppLink>
    </div>
  );
}


export function Phone({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div
      className={`rounded-[2.5rem] bg-ink p-[6px] shadow-[0_40px_60px_-30px_rgba(74,18,28,0.55),0_12px_24px_-12px_rgba(31,23,20,0.35)] ring-1 ring-black/5 ${className}`}
    >
      <div className="overflow-hidden rounded-[2.1rem] bg-white" style={{ aspectRatio: "360 / 800" }}>
        <img
          src={src}
          alt={alt}
          width={720}
          height={1600}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

/**
 * An invitation card that opens like the real one: two door leaves swing out
 * and the card behind them settles. Hover or focus opens it on a desktop; a tap
 * toggles it on a phone.
 */
export function DoorCard({
  card,
  open: forced,
  className = "",
}: {
  card: CardDesign;
  open?: boolean;
  className?: string;
}) {
  // The parent can open or close every card at once; a tap still toggles this one.
  const [open, setOpen] = useState(!!forced);
  useEffect(() => setOpen(!!forced), [forced]);
  const isOpen = open;
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-pressed={isOpen}
      aria-label={`${card.name} invitation design. ${isOpen ? "Close" : "Open"} the doors.`}
      data-open={isOpen}
      className={`door group relative block aspect-[9/20] w-full overflow-hidden rounded-[1.1rem] shadow-[0_28px_48px_-28px_rgba(31,23,20,0.55),0_6px_14px_-8px_rgba(31,23,20,0.25)] ring-1 ring-ink/10 transition-[transform,box-shadow] duration-300 ease-[var(--ease-out-strong)] hover:-translate-y-0.5 active:scale-[0.985] ${className}`}
      style={{ backgroundColor: card.tint }}
    >
      <img
        src={`/cards/${card.slug}/landing.webp`}
        alt={`${card.name}: ${card.blurb}`}
        width={540}
        height={1200}
        loading="lazy"
        decoding="async"
        className="door-landing absolute inset-0 h-full w-full object-cover"
      />
      <img
        src={`/cards/${card.slug}/left.webp`}
        alt=""
        width={270}
        height={1200}
        loading="lazy"
        decoding="async"
        className="door-leaf door-leaf-l absolute inset-y-0 left-0 h-full w-1/2 object-cover"
      />
      <img
        src={`/cards/${card.slug}/right.webp`}
        alt=""
        width={270}
        height={1200}
        loading="lazy"
        decoding="async"
        className="door-leaf door-leaf-r absolute inset-y-0 right-0 h-full w-1/2 object-cover"
      />
      <img
        src={`/cards/${card.slug}/frame.webp`}
        alt=""
        width={540}
        height={1200}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
    </button>
  );
}

/**
 * The fill of a gliding tab pill. The outer pill glides; this inner layer
 * squashes as it lands, a little stretch along the way it moved, then settles.
 * Re-keyed on every change so it plays again; still on the first render.
 */
export function PillFill({ at, className = "bg-maroon" }: { at: string | number; className?: string }) {
  const first = useRef(at);
  const moved = at !== first.current;
  return <span key={String(at)} className={`absolute inset-0 rounded-full ${className} ${moved ? "squash" : ""}`} aria-hidden="true" />;
}
