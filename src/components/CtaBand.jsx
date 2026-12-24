import { ArrowLink, Measure } from "./kit";

/** Closing call to action on a dark band. */
export default function CtaBand({ title, text, label, href }) {
  return (
    <section className="bg-ink py-24 text-white md:py-32">
      <div className="container-grid">
        <Measure dark />
        <div className="grid gap-12 pt-16 md:grid-cols-12 md:items-end">
          <h2 className="t-display text-[clamp(40px,6vw,88px)] md:col-span-8" data-anim="">{title}</h2>
          <div className="md:col-span-4" data-anim="">
            {text ? <p className="t-lede text-white/65">{text}</p> : null}
            <div className="mt-8"><ArrowLink href={href}>{label}</ArrowLink></div>
          </div>
        </div>
      </div>
    </section>
  );
}
