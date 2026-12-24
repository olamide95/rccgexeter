import Media from "./Media";
import { Label, Measure, RiseTitle } from "./kit";

/** Photographic page header, as on the Samprec site. Headings accept *italic*. */
export default function PageHero({ crumb, heading, lede, image, aside }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <Media src={image} kenBurns priority className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,23,53,0.9)_0%,rgba(18,23,53,0.66)_55%,rgba(18,23,53,0.45)_100%)]" />
      <div className="container-grid relative grid gap-x-12 gap-y-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <Label tone="bright">{crumb}</Label>
          <RiseTitle text={heading} className="t-display mt-6 text-[clamp(40px,7vw,86px)] text-white" emClass="italic text-white/75" />
        </div>
        <div className="md:col-span-5 md:self-end" data-anim="">
          {lede ? <p className="t-lede max-w-[48ch] text-white/70">{lede}</p> : null}
          {aside ? <div className="mt-8">{aside}</div> : null}
        </div>
      </div>
      <div className="container-grid relative"><Measure dark /></div>
    </section>
  );
}
