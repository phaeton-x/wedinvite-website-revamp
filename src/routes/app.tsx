import { createFileRoute } from "@tanstack/react-router";
import { storeForAgent, storeUrl } from "@/lib/store";
import type { Store } from "@/lib/store";

/**
 * /app?c=<campaign>&m=<medium>: Android goes to Google Play, iPhone and iPad
 * to the App Store, each with the campaign attached. Computers go to Google
 * Play's web listing (the page's own buttons offer both stores there).
 * &s=ios or &s=android pins the store for links labelled with one store.
 */
export const Route = createFileRoute("/app")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const url = new URL(request.url);
        const campaign = url.searchParams.get("c") ?? "direct";
        const medium = url.searchParams.get("m") ?? "site";
        const pinned = url.searchParams.get("s");
        const store: Store =
          pinned === "ios" || pinned === "android"
            ? pinned
            : (storeForAgent(request.headers.get("user-agent") ?? "") ?? "android");
        return new Response(null, {
          status: 302,
          headers: {
            Location: storeUrl(store, campaign, medium),
            "Cache-Control": "private, no-store",
            Vary: "User-Agent",
          },
        });
      },
    },
  },
});
