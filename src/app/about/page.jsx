import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Media from "@/components/Media";
import Accordion from "@/components/Accordion";
import { Btn, Label, SectionHead } from "@/components/kit";

export const metadata = { title: "About Us — RCCG Glory of God Parish, Exeter" };

export default async function AboutPage() {
  const c = await getContent();
  const a = c.pages.about || {};
  return (
    <>
      <PageHero crumb="About the parish" heading={a.heading} lede={a.lede} image={c.media.aboutHero} />

      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6" data-anim="">
            <Label>Our story</Label>
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)] text-ink">{a.storyHeading}</h2>
            {(a.storyBody || []).map((p, i) => (
              <p key={i} className={i === 0 ? "t-lede mt-8 text-ink/80" : "mt-5 text-[16.5px] leading-[1.75] text-graphite"}>{p}</p>
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              <Btn href="/leadership" variant="ink">Meet the pastors</Btn>
              <Btn href="/contact" variant="outline">Plan your visit</Btn>
            </div>
          </div>
          <div className="grid gap-5 md:col-span-6 md:grid-cols-5">
            <div className="md:col-span-3" data-anim=""><Media src={c.media.aboutStory} caption="Glory House, Northernhay Street" className="aspect-[3/4] rounded-[2px]" /></div>
            <div className="md:col-span-2 md:mt-24" data-anim=""><Media src={c.media.about2} className="aspect-[3/4] rounded-[2px]" /></div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-grid">
          <SectionHead dark eyebrow="Our mandate" title="Three things this church *exists to do.*" />
          <ol className="mt-16 border-t border-white/12">
            {(a.mandate || []).map((m, i) => (
              <li key={i} data-anim="" style={{ transitionDelay: `${i * 0.06}s` }}
                className="group grid gap-6 border-b border-white/12 py-10 md:grid-cols-12 md:items-center">
                <span className="t-figure text-[13px] text-gold-bright md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-5">
                  <p className="t-label text-white/45">{m.label}</p>
                  <h3 className="t-title mt-3 text-[clamp(26px,2.8vw,40px)] transition-colors group-hover:text-gold-bright">{m.title}</h3>
                </div>
                <p className="text-[16px] leading-relaxed text-white/65 md:col-span-4">{m.body}</p>
                <div className="hidden overflow-hidden rounded-[2px] md:col-span-2 md:block">
                  <Media src={m.image} className="aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4" data-anim="">
            <Label>Statement of faith</Label>
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)] text-ink">What we <em className="text-gold">believe.</em></h2>
            <p className="t-lede mt-6 text-graphite">The convictions we share with the Redeemed Christian Church of God worldwide.</p>
          </div>
          <div className="md:col-span-8"><Accordion items={a.faith || []} /></div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-28 text-white md:py-36">
        <Media src={c.media.band1} className="absolute inset-0 -z-10 size-full" imgClassName="opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        <div className="container-grid max-w-[1100px]" data-anim="">
          <Label tone="bright">Our commission</Label>
          <p className="t-display mt-8 text-[clamp(30px,4vw,56px)] leading-[1.1]">
            <span className="text-gold-bright">&ldquo;</span>Commissioned to meet the physical needs of the inhabitants of Exeter and its environs,
            regardless of past or present experiences and situations.<span className="text-gold-bright">&rdquo;</span>
          </p>
        </div>
      </section>
    </>
  );
}
