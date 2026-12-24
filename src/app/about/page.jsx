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
              <Btn href="/leadership" variant="royal">Meet the pastors</Btn>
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

      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Our core values" title="What we *hold dear.*" intro="The values that shape how we worship, serve and live together as a church family." />
          <div className="mt-16 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {(a.values || []).map((v, i) => (
              <div key={v.t} data-anim="" style={{ transitionDelay: `${(i % 3) * 0.05}s` }} className="border-b border-rule py-8 sm:pr-8 lg:[&:nth-child(3n+2)]:px-8 lg:[&:nth-child(3n)]:pl-8 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+2)]:border-r">
                <p className="t-figure text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-title mt-3 text-[24px] text-ink">{v.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite">{v.b}</p>
                <p className="t-label mt-4 text-graphite-light">{v.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4" data-anim="">
            <Label>Statement of faith</Label>
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)] text-ink">What we <em className="text-gold">believe.</em></h2>
            <p className="t-lede mt-6 text-graphite">The convictions we share with the Redeemed Christian Church of God worldwide.</p>
            {a.rccg ? <p className="mt-6 text-[15px] leading-relaxed text-graphite">{a.rccg}</p> : null}
          </div>
          <div className="md:col-span-8"><Accordion items={a.faith || []} /></div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5" data-anim="">
            <Label tone="bright">How it all began</Label>
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)]">The origin of <em className="text-gold-bright">the RCCG.</em></h2>
            <div className="mt-10 grid grid-cols-3 border-t border-white/12">
              {[["1909", "Pa Akindayomi born"], ["1952", "The church is born"], ["1981", "Pastor Adeboye leads"]].map(([y, l]) => (
                <div key={y} className="border-r border-white/12 py-6 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4">
                  <p className="t-num text-[clamp(34px,3.4vw,48px)] text-white">{y}</p>
                  <p className="mt-2 text-[13px] text-white/55">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 text-[17px] leading-[1.75] text-white/70 md:col-span-6 md:col-start-7" data-anim="">
            {(a.origin || []).map((t, i) => <p key={i}>{t}</p>)}
          </div>
        </div>
      </section>

      <section id="next-steps" className="scroll-mt-32 bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Next steps" title="Belong, *be baptised, be blessed.*" action={<Btn href="/contact" variant="royal">Talk to us</Btn>} />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {(a.nextSteps || []).map((n, i) => (
              <div key={n.t} data-anim="" style={{ transitionDelay: `${i * 0.06}s` }} className="rounded-[3px] border border-rule bg-chalk p-8">
                <p className="t-figure text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-title mt-4 text-[26px] text-ink">{n.t}</h3>
                <p className="mt-4 text-[15.5px] leading-relaxed text-graphite">{n.b}</p>
              </div>
            ))}
          </div>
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
