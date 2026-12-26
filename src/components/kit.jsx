import Link from "next/link";

export const cn = (...c) => c.filter(Boolean).join(" ");

/** Small uppercase eyebrow. */
export function Label({ children, tone = "gold", className = "" }) {
  // Figma-style pill eyebrow: a dot and uppercase text on a soft tint
  if (tone === "gold" || tone === "bright" || tone === "violet") {
    const t = { gold: "", bright: "on-dark", violet: "violet" }[tone];
    return <p className={className}><span className={cn("pill-eyebrow", t)}>{children}</span></p>;
  }
  const tones = { light: "text-white/55", muted: "text-graphite" };
  return <p className={cn("t-label", tones[tone], className)}>{children}</p>;
}

/** Hairline divider with ruler ticks. */
export function Measure({ dark, className = "" }) {
  return <div aria-hidden className={cn("measure", dark && "measure-dark", className)} />;
}

/**
 * Text with *italic* segments, e.g. "Two gatherings *every week*".
 * Italic parts take the accent colour given in emClass.
 */
export function Rich({ text = "", emClass = "" }) {
  const parts = String(text).split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((p, i) =>
    p.startsWith("*") && p.endsWith("*") ? <em key={i} className={emClass}>{p.slice(1, -1)}</em> : <span key={i}>{p}</span>
  );
}

/** Headline whose words rise one by one out of a mask. Supports *italic*. */
export function RiseTitle({ text = "", className = "", emClass = "italic text-white/80", delay = 0.08, as: Tag = "h1" }) {
  const words = [];
  String(text).split(/(\*[^*]+\*)/g).filter(Boolean).forEach((seg) => {
    const em = seg.startsWith("*") && seg.endsWith("*");
    seg.replace(/^\*|\*$/g, "").split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, em }));
  });
  return (
    <Tag className={className}>
      {words.map((t, i) => (
        <span key={i} className="rise-word">
          <span className={t.em ? emClass : ""} style={{ animationDelay: `${delay + i * 0.045}s` }}>{t.w}</span>
          {"\u00a0"}
        </span>
      ))}
    </Tag>
  );
}

/** Section heading: eyebrow, display title, optional intro and action. */
export function SectionHead({ eyebrow, title, intro, dark, action, className = "", center }) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:items-end", className)} data-anim="">
      <div className={cn(center ? "md:col-span-12 text-center" : intro || action ? "md:col-span-7" : "md:col-span-12")}>
        <Label tone={dark ? "bright" : "gold"}>{eyebrow}</Label>
        <h2 className={cn("t-display mt-5 text-[clamp(34px,4.4vw,64px)]", dark ? "text-white" : "text-ink", center && "mx-auto max-w-[18ch]")}>
          {typeof title === "string" ? <Rich text={title} emClass="grad-text" /> : title}
        </h2>
      </div>
      {(intro || action) && !center ? (
        <div className="flex flex-col gap-6 md:col-span-5 md:items-end">
          {intro ? <p className={cn("t-lede max-w-[46ch] md:text-right", dark ? "text-white/65" : "text-graphite")}>{intro}</p> : null}
          {action}
        </div>
      ) : null}
      {intro && center ? <p className={cn("t-lede mx-auto max-w-[52ch] text-center md:col-span-12", dark ? "text-white/65" : "text-graphite")}>{intro}</p> : null}
    </div>
  );
}

/** The site's button: squared, with a gold rule that draws across on hover. */
export function Btn({ href, children, variant = "ink", size, className = "", external, ...rest }) {
  const cls = cn("btn", `btn-${variant}`, size && `btn-${size}`, className);
  if (!href) return <button className={cls} {...rest}>{children}</button>;
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return <a className={cls} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...rest}>{children}</a>;
  }
  return <Link className={cls} href={href} {...rest}>{children}</Link>;
}

/** Round arrow link, as used under the hero headline. */
export function ArrowLink({ href, children, dark = true }) {
  return (
    <Link href={href} className={cn("group inline-flex shrink-0 items-center gap-4 text-[15px] font-[600]", dark ? "text-white" : "text-ink")}>
      <span className={cn(
        "flex size-14 items-center justify-center rounded-full border transition-all duration-500 group-hover:scale-110",
        dark ? "border-white/35 group-hover:border-gold-bright group-hover:bg-gold-bright group-hover:text-ink"
             : "border-ink/25 group-hover:border-ink group-hover:bg-ink group-hover:text-white"
      )}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </span>
      {children}
    </Link>
  );
}
