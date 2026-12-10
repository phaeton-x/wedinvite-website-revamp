export const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.matrimony.wedinvite";
export const APP_STORE = "https://apps.apple.com/in/app/wedinvite-wedding-invitations/id6801013913";

/**
 * App Store Connect "provider token" (App Analytics > Campaigns). Apple only
 * attributes `ct` campaign links when `pt` is present, so set this to count
 * iPhone installs by campaign.
 */
const APPLE_PROVIDER_TOKEN = "";

export type Store = "android" | "ios";

/** Campaign names in links and analytics: lowercase, dashes, no spaces. */
function clean(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 40) || "site";
}

export function storeUrl(store: Store, campaign: string, medium = "site") {
  const c = clean(campaign);
  if (store === "ios") {
    const params = new URLSearchParams({ ct: c, mt: "8" });
    if (APPLE_PROVIDER_TOKEN) params.set("pt", APPLE_PROVIDER_TOKEN);
    return `${APP_STORE}?${params}`;
  }
  const referrer = `utm_source=wedinvite_web&utm_medium=${clean(medium)}&utm_campaign=${c}`;
  return `${PLAY_STORE}&referrer=${encodeURIComponent(referrer)}`;
}

/** iPhone, iPad (including iPadOS that reports a Mac), Android, or neither. */
export function storeForAgent(userAgent: string, touchPoints = 0): Store | null {
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  if (/macintosh/i.test(userAgent) && touchPoints > 1) return "ios";
  return null;
}

/** The one link every "Get the app" button uses; /app sends each phone to its own store. */
export function appHref(campaign: string, medium = "site") {
  return `/app?c=${clean(campaign)}${medium === "site" ? "" : `&m=${clean(medium)}`}`;
}
