import { useEffect, useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BRAND, BRAND_LOCKUP, PLAY_URL } from "@/lib/site";

const NAV = [
  { href: "/#work", label: "How it works", kind: "hash" as const },
  { href: "/blog", label: "Blog", kind: "route" as const },
  {
    href: "/tools/wedding-guest-list-template",
    label: "Tools",
    kind: "tools" as const,
  },
  { href: "/#questions", label: "FAQ", kind: "hash" as const },
];

function BrandMark({ onDark }: { onDark: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <img
        src={onDark ? "/logo-mark.svg" : "/logo-mark.png"}
        alt=""
        className={
          onDark
            ? "size-8 shrink-0"
            : "size-8 shrink-0 rounded-md"
        }
        width={32}
        height={32}
        aria-hidden
      />
      <span className="min-w-0 leading-tight">
        <span
          className={
            onDark
              ? "block font-display text-[1.05rem] font-medium tracking-tight text-paper"
              : "block font-display text-[1.05rem] font-medium tracking-tight text-maroon"
          }
        >
          {BRAND}
        </span>
        <span
          className={
            onDark
              ? "hidden text-[10px] text-paper/60 sm:block"
              : "hidden text-[10px] text-muted sm:block"
          }
        >
          by Matrimony.com
        </span>
      </span>
      <span className="sr-only">{BRAND_LOCKUP}</span>
    </span>
  );
}

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = solid
    ? "text-muted transition-colors hover:text-ink"
    : "text-paper/75 transition-colors hover:text-paper";

  return (
    <header
      className={
        solid
          ? "sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md"
          : "absolute inset-x-0 top-0 z-30 border-b border-white/8 bg-black/15 backdrop-blur-md"
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          to="/"
          className="group min-w-0"
          onClick={() => setOpen(false)}
          aria-label={BRAND_LOCKUP}
        >
          <BrandMark onDark={!solid} />
        </Link>

        <nav
          className="hidden items-center gap-7 text-sm md:flex"
          aria-label="Main"
        >
          {NAV.map((item) =>
            item.kind === "route" ? (
              <Link key={item.label} to="/blog" className={linkClass}>
                {item.label}
              </Link>
            ) : item.kind === "tools" ? (
              <Link
                key={item.label}
                to="/tools/$slug"
                params={{ slug: "wedding-guest-list-template" }}
                className={linkClass}
              >
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ),
          )}
          <a
            href={PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={
              solid
                ? "rounded-md bg-maroon px-4 py-2.5 font-medium text-paper transition-transform duration-150 hover:bg-maroon-deep active:scale-[0.97]"
                : "rounded-md bg-paper px-4 py-2.5 font-medium text-maroon transition-transform duration-150 hover:bg-cream active:scale-[0.97]"
            }
          >
            Get it on Google Play
          </a>
        </nav>

        <button
          type="button"
          className={
            solid
              ? "inline-flex size-10 items-center justify-center rounded-md border border-line text-ink md:hidden"
              : "inline-flex size-10 items-center justify-center rounded-md border border-white/20 text-paper md:hidden"
          }
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div
          id={menuId}
          className="border-t border-line bg-paper md:hidden"
          role="dialog"
          aria-label={`${BRAND} menu`}
        >
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 text-base">
            {NAV.map((item) =>
              item.kind === "route" ? (
                <Link
                  key={item.label}
                  to="/blog"
                  className="rounded-md px-2 py-3 text-ink hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ) : item.kind === "tools" ? (
                <Link
                  key={item.label}
                  to="/tools/$slug"
                  params={{ slug: "wedding-guest-list-template" }}
                  className="rounded-md px-2 py-3 text-ink hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-md px-2 py-3 text-ink hover:bg-cream"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ),
            )}
            <a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-md bg-maroon px-4 py-3 text-center font-medium text-paper active:scale-[0.97]"
              onClick={() => setOpen(false)}
            >
              Get it on Google Play
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
