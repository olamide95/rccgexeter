import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import Media from "./Media";

/** Photo card with a title and a rule-link, like Samprec's insight cards. */
export function FeatureCard({ item, index = 0, dark = false }) {
  const Wrapper = item.href ? Link : "div";
  const props = item.href ? { href: item.href } : {};
  return (
    <Wrapper {...props} data-anim="" style={{ transitionDelay: `${(index % 4) * 0.06}s` }} className="group block">
      <div className="overflow-hidden rounded-[2px]">
        <Media src={item.image} className="aspect-[4/3]" imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]" />
      </div>
      {item.tag ? <p className={`t-label mt-6 ${dark ? "text-gold-bright" : "text-gold"}`}>{item.tag}</p> : null}
      <h3 className={`t-title mt-3 text-[clamp(22px,2vw,28px)] ${dark ? "text-white" : "text-ink"}`}>{item.title}</h3>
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
      className="group relative block overflow-hidden rounded-[2px] bg-ink">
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

/** Event row: big date, title and time, with a photo that grows on hover. */
export function EventCard({ item, index = 0, dark = false }) {
  return (
    <Link href="/events" data-anim="" style={{ transitionDelay: `${(index % 4) * 0.05}s` }}
      className={`group grid grid-cols-[72px_1fr] items-center gap-x-6 gap-y-3 border-b py-7 md:grid-cols-[96px_160px_1fr_auto] md:gap-x-10 ${dark ? "border-white/12" : "border-rule"}`}>
      <span className="text-center">
        <span className={`t-num block ${/^\d+$/.test(item.day) ? "text-[clamp(44px,4.4vw,60px)]" : "text-[clamp(28px,2.6vw,38px)]"} ${dark ? "text-white" : "text-ink"}`}>{item.day}</span>
        <span className={`t-label mt-2 block ${dark ? "text-gold-bright" : "text-gold"}`}>{item.month}</span>
      </span>
      <div className="hidden overflow-hidden rounded-[2px] md:block">
        <Media src={item.image} className="aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
      </div>
      <span>
        <span className={`t-title block text-[clamp(21px,2vw,28px)] transition-colors ${dark ? "text-white group-hover:text-gold-bright" : "text-ink group-hover:text-gold"}`}>{item.title}</span>
        <span className={`mt-2 block max-w-[60ch] text-[15px] leading-relaxed ${dark ? "text-white/60" : "text-graphite"}`}>{item.body}</span>
      </span>
      <span className={`col-start-2 t-figure text-[14px] md:col-start-auto md:text-right ${dark ? "text-white/70" : "text-graphite"}`}>{item.time}</span>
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
      <div className="relative overflow-hidden rounded-[2px]">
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
