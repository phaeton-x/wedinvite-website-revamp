import type { BlogCover } from "@/content/blog-covers";

/**
 * A guide's cover at a fixed 16:9 (or square for thumbnails). Photographs fill
 * the frame; card designs and app screens stand on the wall like the
 * objects in the landing page.
 */
export function Cover({
  cover,
  eager = false,
  thumb = false,
  onWall = false,
  className = "",
}: {
  cover: BlogCover;
  eager?: boolean;
  thumb?: boolean;
  /** Set when the cover sits on the wall colour, so cards and screens get a cream ground instead. */
  onWall?: boolean;
  className?: string;
}) {
  const loading = eager ? "eager" : "lazy";
  const ground = onWall ? "bg-cream" : "bg-wall";
  const frame = `relative overflow-hidden ${thumb ? "aspect-square rounded-xl" : "aspect-[16/9] rounded-[1.5rem]"} ${className}`;

  if (cover.type === "photo") {
    return (
      <div className={`${frame} bg-wall`}>
        <img
          src={cover.src}
          srcSet={cover.small ? `${cover.small} 640w, ${cover.src} 1280w` : undefined}
          sizes={cover.small ? (thumb ? "160px" : eager ? "(min-width: 1024px) 80vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw") : undefined}
          alt={cover.alt}
          width={1280}
          height={720}
          loading={loading}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className="cover-media h-full w-full object-cover"
          style={{ objectPosition: cover.position ?? "50% 50%" }}
        />
      </div>
    );
  }

  if (cover.type === "card") {
    return (
      <div className={`${frame} ${ground}`}>
        <img
          src={`/cards/${cover.slug}/landing.webp`}
          alt={cover.alt}
          width={540}
          height={1200}
          loading={loading}
          decoding="async"
          className={`cover-media absolute left-1/2 -translate-x-1/2 object-cover shadow-[0_28px_48px_-24px_rgba(74,18,28,0.55)] ring-1 ring-ink/10 ${
            thumb
              ? "top-[12%] h-[120%] w-auto rounded-md"
              : "top-[8%] h-[150%] w-auto rounded-xl"
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`${frame} ${ground}`}>
      <div
        className={`cover-media absolute left-1/2 -translate-x-1/2 bg-ink shadow-[0_28px_48px_-24px_rgba(74,18,28,0.55)] ${
          thumb ? "top-[14%] w-[52%] rounded-[0.9rem] p-[3px]" : "top-[9%] w-[30%] rounded-[1.6rem] p-[5px]"
        }`}
      >
        <img
          src={cover.src}
          alt={cover.alt}
          width={720}
          height={1600}
          loading={loading}
          decoding="async"
          className={`aspect-[360/800] w-full object-cover object-top ${thumb ? "rounded-[0.75rem]" : "rounded-[1.3rem]"}`}
        />
      </div>
    </div>
  );
}
