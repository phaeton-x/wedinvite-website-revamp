import { Link } from "@tanstack/react-router";
import {
  BRAND,
  BRAND_LOCKUP,
  COMPANY,
  COMPANY_URL,
  SUPPORT_EMAIL,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-mark.svg"
              alt=""
              className="size-8 shrink-0"
              width={32}
              height={32}
              aria-hidden
            />
            <div>
              <p className="font-display text-lg font-medium tracking-tight">
                {BRAND}
              </p>
              <p className="text-[10px] text-paper/55">by Matrimony.com</p>
            </div>
            <span className="sr-only">{BRAND_LOCKUP}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
            Built for the many events of an Indian wedding.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-wide text-paper/45 uppercase">
            Product
          </p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>
              <a href="/#work" className="hover:text-paper">
                How it works
              </a>
            </li>
            <li>
              <Link to="/blog" className="hover:text-paper">
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/tools/$slug"
                params={{ slug: "wedding-guest-list-template" }}
                className="hover:text-paper"
              >
                Free tools
              </Link>
            </li>
            <li>
              <Link to="/credits" className="hover:text-paper">
                Credits
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-paper">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium tracking-wide text-paper/45 uppercase">
            Legal
          </p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>
              <Link to="/privacy-policy" className="hover:text-paper">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="hover:text-paper">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium tracking-wide text-paper/45 uppercase">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>
              <a
                className="hover:text-paper"
                href={`mailto:${SUPPORT_EMAIL}`}
              >
                {SUPPORT_EMAIL}
              </a>
            </li>
            <li>
              <a
                className="hover:text-paper"
                href={COMPANY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {COMPANY}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BRAND_LOCKUP}. All rights reserved.</p>
          <p>
            WedInvite is a product of{" "}
            <a
              href={COMPANY_URL}
              className="underline-offset-2 hover:text-paper hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {COMPANY}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
