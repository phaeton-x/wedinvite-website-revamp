import type { CSSProperties } from "react";

/*
 * The home page's quiet festive layer. Decoration only: hidden from assistive
 * tech, never takes a tap, and still for anyone who asks for reduced motion.
 */

/*
 * The ornaments are gold line art kept as shape only (transparency). The page
 * paints them with currentColor, so each section sets its own tint and
 * strength with a text colour class, e.g. text-brass/[0.14].
 */
const shape = (url: string, size = "contain", repeat = "no-repeat"): CSSProperties => ({
  backgroundColor: "currentColor",
  WebkitMaskImage: `url(${url})`,
  maskImage: `url(${url})`,
  WebkitMaskSize: size,
  maskSize: size,
  WebkitMaskRepeat: repeat,
  maskRepeat: repeat,
  WebkitMaskPosition: "center",
  maskPosition: "center",
});

/** A lotus mandala medallion, as carved on temple ceilings. Turns very slowly. */
export function Lotus({ className = "" }: { className?: string }) {
  return <span className={`motif pointer-events-none absolute block ${className}`} style={shape("/ornaments/medallion.webp")} aria-hidden="true" />;
}

/** A paisley and vine corner, as on the corners of a wedding card. */
export function Corner({ className = "" }: { className?: string }) {
  return <span className={`pointer-events-none absolute block ${className}`} style={shape("/ornaments/corner.webp")} aria-hidden="true" />;
}

/** A Mughal jaali lattice, tiled, fading out from the right. */
export function Jaali({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute block ${className}`}
      style={{
        backgroundColor: "currentColor",
        WebkitMaskImage: "url(/ornaments/jaali.webp), radial-gradient(75% 90% at 100% 50%, #000, transparent)",
        maskImage: "url(/ornaments/jaali.webp), radial-gradient(75% 90% at 100% 50%, #000, transparent)",
        WebkitMaskSize: "9rem 9rem, 100% 100%",
        maskSize: "9rem 9rem, 100% 100%",
        WebkitMaskRepeat: "repeat, no-repeat",
        maskRepeat: "repeat, no-repeat",
        WebkitMaskComposite: "source-in",
        maskComposite: "intersect",
      }}
      aria-hidden="true"
    />
  );
}

/** WhatsApp's speech-bubble mark, in its own green. */
export function WaGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path fill="#25D366" d="M12 2.2A9.8 9.8 0 0 0 3.6 17L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2z" />
      <path
        fill="#fff"
        d="M9.1 7.3c-.2-.5-.4-.5-.6-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4l-2-1c-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.6l-.9-2.3z"
      />
    </svg>
  );
}
