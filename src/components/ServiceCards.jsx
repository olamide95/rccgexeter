import Media from "./Media";

/** The weekly gatherings, as tall photo cards with the time set large. */
export default function ServiceCards({ site }) {
  const cards = [...(site?.services || [])];
  if (site?.prayerCard) cards.push({ ...site.prayerCard, prayer: true });
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {cards.map((s, i) => (
        <article key={i} data-day={s.prayer ? undefined : s.day} data-anim="" style={{ transitionDelay: `${i * 0.08}s` }}
          className="svc group relative isolate overflow-hidden rounded-[2px] bg-ink text-white">
          <Media src={s.image} className="absolute inset-0 -z-10 size-full" imgClassName="opacity-70 transition-transform duration-[1200ms] group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
          <div className="flex min-h-[440px] flex-col justify-between p-8">
            <div className="flex items-center justify-between">
              <p className="t-label text-gold-bright">{s.dayName}</p>
              <span className="live-badge hidden items-center gap-2 rounded-full bg-gold-bright px-3 py-1 text-[11px] font-[700] uppercase tracking-[.14em] text-ink">
                <span className="size-1.5 animate-pulse rounded-full bg-ink" />Live now
              </span>
            </div>
            <div>
              <p className="t-num text-[clamp(72px,7vw,104px)]">{s.time}<span className="ml-2 align-top font-sans text-[16px] font-[600] tracking-normal text-white/60">{s.meridiem}</span></p>
              <h3 className="t-title mt-5 text-[28px]">{s.name}</h3>
              <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-white/65">
                {s.description}{s.prayer && site?.prayerLine ? ` Call ${site.prayerLine}.` : ""}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
