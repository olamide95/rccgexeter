/**
 * Figma-style moving ribbon: italic gradient words alternating with spaced capitals,
 * on the night-violet band. Words come from site.ribbon (editable in admin).
 */
const DEFAULT = ["Welcome Home", "Jesus is Lord", "One Family", "Every Nation", "God's Glory", "Come as you are"];

export default function Ribbon({ words }) {
  const list = (words && words.length ? words : DEFAULT).filter(Boolean);
  const all = list.concat(list, list);
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink py-5" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap" style={{ animationDuration: "48s" }}>
        {all.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {i % 2 === 0
              ? <span className="t-title grad-text text-[clamp(24px,2.6vw,36px)] italic">{t}</span>
              : <span className="text-[clamp(13px,1.1vw,16px)] font-[700] uppercase tracking-[.32em] text-white/85">{t}</span>}
            <span className="size-1.5 rounded-full bg-white/30" />
          </span>
        ))}
      </div>
    </div>
  );
}
