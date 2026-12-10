import { PLAY_BADGE, PLAY_URL } from "@/lib/site";

export function PlayBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block transition-opacity hover:opacity-90 ${className}`}
      aria-label="Get it on Google Play"
    >
      <img
        src={PLAY_BADGE}
        alt="Get it on Google Play"
        width={155}
        height={60}
        className="h-14 w-auto"
      />
    </a>
  );
}
