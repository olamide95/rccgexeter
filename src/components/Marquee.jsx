/** Slow scrolling line of the year's confession, between hairlines. */
export default function Marquee({ items = [] }) {
  if (!items.length) return null;
  const all = items.concat(items);
  return (
    <div className="overflow-hidden border-b border-rule bg-chalk py-6" aria-hidden>
      <div className="marquee flex w-max items-center gap-12 whitespace-nowrap">
        {all.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="t-title text-[clamp(22px,2.4vw,32px)] italic text-ink/80">{t}</span>
            <svg viewBox="0 0 24 24" className="size-3.5 text-gold-deep" fill="currentColor"><path d="M11 2h2v7h7v2h-7v11h-2V11H4V9h7z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
