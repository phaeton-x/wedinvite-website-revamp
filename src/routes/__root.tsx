import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { StorePicker } from "@/components/landing/app-link";
import appCss from "../styles.css?url";

const APP_NAME = "WedInvite";

export const Route = createRootRoute({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      /* Pages set their own title. Only the root matching means no page has this address. */
      { title: matches.length === 1 ? `Page not found | ${APP_NAME}` : APP_NAME },
      { name: "theme-color", content: "#6b1d2a" },
    ],
    links: [
      /* The tab icon is the envelope from the logo (public/logo.png). */
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icon-192.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
    ],
  }),
  component: () => (
    <html lang="en-IN" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <StorePicker />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
