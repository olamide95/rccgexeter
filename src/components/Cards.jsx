import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import Media from "./Media";

/** Photo card with a title and a rule-link, like Samprec's insight cards. */
export function FeatureCard({ item, index = 0, dark = false }) {
  const Wrapper = item.href ? Link : "div";
  const props = item.href ? { href: item.href } : {};
  return (
    <Wrapper {...props} data-anim="" style={{ transitionDelay: `${(index % 4) * 0.06}s` }} className="group block">
      <div className="relative overflow-hidden rounded-[22px] shadow-[0_24px_50px_-30px_rgba(16,12,34,0.45)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-28px_rgba(123,63,242,0.45)]">
        <Media src={item.image} className="aspect-[4/3]" imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-[700] uppercase tracking-[.14em] text-ink backdrop-blur">{item.tag || "Next step"}</span>
      </div>
      <div className="mt-6 flex items-baseline gap-4">
        <span className="t-display grad-text text-[44px] italic leading-none">{String(index + 1).padStart(2, "0")}</span>
        <h3 className={`t-title text-[clamp(22px,2vw,28px)] ${dark ? "text-white" : "text-ink"}`}>{item.title}</h3>
      </div>
      <p className={`mt-3 text-[15.5px] leading-relaxed ${dark ? "text-white/60" : "text-graphite"}`}>{item.body}</p>
      {item.href ? (
        <span className={`link-rule mt-5 inline-flex items-center gap-1.5 text-[14px] font-[600] ${dark ? "text-white" : "text-ink"}`}>
          Find out more <ArrowUpRight className="size-4" />
        </span>
      ) : null}
    </Wrapper>
  );
}

/** Ministry tile: photograph with the name over it, details rise on hover. */
export function MinistryCard({ item, index = 0 }) {
  return (
    <Link href="/contact" data-anim="" style={{ transitionDelay: `${(index % 4) * 0.06}s` }}
      className="group relative block overflow-hidden rounded-[22px] bg-ink">
      <Media src={item.image} className="aspect-[3/4]" imgClassName="opacity-80 transition-all duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.05] group-hover:opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="t-figure text-[12px] text-gold-bright">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="t-title mt-2 text-[26px] text-white">{item.title}</h3>
        <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] [grid-template-rows:0fr] group-hover:[grid-template-rows:1fr]">
          <p className="overflow-hidden text-[14.5px] leading-relaxed text-white/70"><span className="block pt-3">{item.body}</span></p>
        </div>
      </div>
      <span className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-500 group-hover:border-gold-bright group-hover:bg-gold-bright group-hover:text-ink">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}

const TILES = ["from-[#ff8a3d] to-[#ff6a13]", "from-[#a78bfa] to-[#7b3ff2]", "from-[#6aa4ff] to-[#3b7bf6]", "from-[#c084fc] to-[#9333ea]"];

/** Event row (Figma "Coming up"): coloured date tile, title, time, and a photo on wide screens. */
export function EventCard({ item, index = 0, dark = false }) {
  const weekly = /weekly/i.test(item.month || "");
  return (
    <Link href="/events" data-anim="" style={{ transitionDelay: `${(index % 4) * 0.05}s` }}
      className={`spot group grid grid-cols-[64px_1fr_auto] items-center gap-x-5 gap-y-2 rounded-[20px] border p-4 transition-all duration-500 hover:-translate-y-0.5 md:grid-cols-[72px_120px_1fr_auto_auto] md:gap-x-7 md:p-5 ${dark ? "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]" : "border-rule bg-white hover:border-violet/30 hover:shadow-[0_22px_44px_-28px_rgba(123,63,242,0.45)]"}`}>
      <span className={`flex aspect-square flex-col items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-[0_12px_26px_-14px_rgba(16,12,34,0.6)] ${TILES[index % TILES.length]}`}>
        <span className={`font-display font-[500] leading-none ${/^\d+$/.test(item.day) ? "text-[28px]" : "text-[18px]"}`}>{item.day}</span>
        <span className="mt-1 text-[9px] font-[700] uppercase tracking-[.14em] text-white/85">{weekly ? "Every" : item.month}</span>
      </span>
      <div className="hidden overflow-hidden rounded-2xl md:block">
        <Media src={item.image} className="aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
      </div>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2.5">
          <span className={`t-sub text-[clamp(17px,1.5vw,20px)] transition-colors ${dark ? "text-white" : "text-ink group-hover:text-violet"}`}>{item.title}</span>
          {weekly ? <span className="rounded-full bg-peach px-2.5 py-0.5 text-[9.5px] font-[800] uppercase tracking-[.14em] text-flame">Weekly</span> : null}
        </span>
        <span className={`mt-1 block max-w-[64ch] text-[14px] leading-relaxed ${dark ? "text-white/60" : "text-graphite"}`}>{item.body}</span>
      </span>
      <span className={`col-start-2 text-[13.5px] font-[600] md:col-start-auto md:text-right ${dark ? "text-white/70" : "text-graphite"}`}>{item.time}</span>
      <span className={`hidden size-10 items-center justify-center rounded-full border transition-all duration-500 md:flex ${dark ? "border-white/20 text-white group-hover:bg-white group-hover:text-ink" : "border-rule text-ink group-hover:border-violet group-hover:bg-violet group-hover:text-white"}`}>
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}

/** Sermon archive row. */
export function SermonRow({ item, index = 0 }) {
  const ext = Boolean(item.videoUrl);
  const L = ext ? "a" : Link;
  const props = ext ? { href: item.videoUrl, target: "_blank", rel: "noopener noreferrer" } : { href: "/live" };
  return (
    <L {...props} data-anim="" style={{ transitionDelay: `${(index % 5) * 0.04}s` }}
      className="group grid grid-cols-[120px_1fr_auto] items-center gap-6 border-b border-rule py-5 md:grid-cols-[180px_120px_1fr_auto] md:gap-10">
      <div className="relative overflow-hidden rounded-[22px]">
        <Media src={item.image} className="aspect-video" imgClassName="transition-transform duration-700 group-hover:scale-105" />
      </div>
      <span className="t-figure hidden text-[13.5px] text-graphite md:block">{item.day}<br />{item.year}</span>
      <span>
        <span className="t-title block text-[clamp(19px,1.8vw,24px)] text-ink transition-colors group-hover:text-gold">{item.title}</span>
        <span className="mt-1 block text-[14px] text-graphite">{item.speaker}</span>
      </span>
      <span className="flex size-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
        <Play className="size-4 translate-x-[1px]" />
      </span>
    </L>
  );
}
