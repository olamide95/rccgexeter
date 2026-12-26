import Link from "next/link";
import { Play } from "lucide-react";
import Media from "./Media";

/** Video frame: an embed when there is one, otherwise a photo with a play button. */
export default function Player({ image, tag = "Live Sunday", embed = "", href = "/live", className = "" }) {
  if (embed) {
    return (
      <div className={`relative aspect-video overflow-hidden rounded-[22px] bg-ink ${className}`} data-anim="">
        <iframe src={embed} title="Live stream" allowFullScreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          className="absolute inset-0 size-full border-0" />
      </div>
    );
  }
  return (
    <Link href={href} target={href.startsWith("http") ? "_blank" : undefined} className={`group relative block aspect-video overflow-hidden rounded-[22px] bg-ink ${className}`} data-anim="" aria-label="Watch the service">
      <Media src={image} className="size-full" imgClassName="opacity-80 transition-transform duration-[1200ms] group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
      <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ink/70 px-3.5 py-1.5 text-[11px] font-[700] uppercase tracking-[.14em] text-white backdrop-blur">
        <span className="size-1.5 animate-pulse rounded-full bg-gold-bright" />{tag}
      </span>
      <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink transition-all duration-500 group-hover:scale-110 group-hover:bg-gold-bright">
        <Play className="size-6 translate-x-[2px]" />
      </span>
    </Link>
  );
}
