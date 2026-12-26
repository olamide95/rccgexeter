import Media from "./Media";
import AddToCalendar from "./AddToCalendar";

const CHIPS = ["chip-flame", "chip-violet", "chip-sky", "chip-rose"];
const ICONS = [
  <path key="a" d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />,
  <path key="b" d="M4 5a2 2 0 0 1 2-2h11v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h6" />,
  <path key="c" d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" />,
];

/** The weekly gatherings: photo cards, the first one lit in the Figma flame gradient. */
export default function ServiceCards({ site }) {
  const cards = [...(site?.services || [])];
  if (site?.prayerCard) cards.push({ ...site.prayerCard, prayer: true });
  const location = [site?.venue, site?.address1, site?.address2].filter(Boolean).join(", ");
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {cards.map((s, i) => {
        const lead = i === 0;
        return (
          <article key={i} data-day={s.prayer ? undefined : s.day} data-anim="" style={{ transitionDelay: `${i * 0.08}s` }}
            className={`svc spot group relative isolate overflow-hidden rounded-[26px] text-white transition-transform duration-500 hover:-translate-y-1.5 ${lead ? "bg-gradient-to-br from-[#ff8a3d] via-[#ff6a13] to-[#e2470b] shadow-[0_30px_60px_-28px_rgba(255,106,19,0.75)]" : "border border-white/10 bg-white/[0.04]"}`}>
            <Media src={s.image} className="absolute inset-0 -z-10 size-full"
              imgClassName={`transition-transform duration-[1200ms] group-hover:scale-105 ${lead ? "opacity-25 mix-blend-luminosity" : "opacity-55"}`} />
            <div className={`absolute inset-0 -z-10 ${lead ? "bg-gradient-to-t from-[#e2470b]/90 via-[#ff6a13]/50 to-transparent" : "bg-gradient-to-t from-ink via-ink/75 to-ink/25"}`} />
            <div className="flex min-h-[460px] flex-col justify-between p-7 md:p-8">
              <div className="flex items-center justify-between">
                <span className={`chip ${lead ? "bg-white/20 backdrop-blur" : CHIPS[i % CHIPS.length]}`}>
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[i % ICONS.length]}</svg>
                </span>
                {lead ? <span className="rounded-full bg-white px-3 py-1 text-[10.5px] font-[800] uppercase tracking-[.14em] text-[#e2470b]">Main service</span> : null}
                <span className="live-badge hidden items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-[700] uppercase tracking-[.14em] text-ink">
                  <span className="size-1.5 animate-pulse rounded-full bg-[#ff6a13]" />Live now
                </span>
              </div>
              <div>
                <p className={`text-[11px] font-[700] uppercase tracking-[.18em] ${lead ? "text-white/85" : "text-[#ff9a5a]"}`}>{s.dayName}</p>
                <p className="t-num mt-2 text-[clamp(64px,6.4vw,96px)] leading-none">{s.time}<span className="ml-2 align-top font-sans text-[16px] font-[600] tracking-normal text-white/70">{s.meridiem}</span></p>
                <h3 className="t-title mt-4 text-[26px]">{s.name}</h3>
                <p className="mt-3 max-w-[36ch] text-[14.5px] leading-relaxed text-white/75">
                  {s.description}{s.prayer && site?.prayerLine ? ` Call ${site.prayerLine}.` : ""}
                </p>
                <div className="mt-6">
                  {s.prayer
                    ? (site?.prayerLine ? <a href={`tel:${site.prayerLineTel || site.prayerLine}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[12.5px] font-[650] backdrop-blur transition hover:bg-white hover:text-ink">Call the prayer line</a> : null)
                    : <AddToCalendar service={s} location={location} />}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
