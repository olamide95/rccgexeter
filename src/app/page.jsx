import Link from "next/link";
import { getContent } from "@/lib/content";
import HeroCarousel from "@/components/HeroCarousel";
import NextService from "@/components/NextService";
import Marquee from "@/components/Marquee";
import Media from "@/components/Media";
import Player from "@/components/Player";
import Gallery from "@/components/Gallery";
import Testimonies from "@/components/Testimonies";
import ServiceCards from "@/components/ServiceCards";
import { FeatureCard, MinistryCard, EventCard } from "@/components/Cards";
import { Btn, Label, Measure, SectionHead, ArrowLink } from "@/components/kit";

export default async function HomePage() {
  const c = await getContent();
  const home = c.pages.home || {};
  const slides = home.slides?.length ? home.slides : [{
    kicker: home.kicker, title: home.heading, text: home.lede, ctaLabel: "Plan your visit", ctaHref: "/contact",
    image: c.media.heroPoster, video: c.media.heroVideo,
  }];
  const pastors = c.pages.leadership?.parishPastors || {};
  const [lead, ...rest] = (home.welcomeHeading || "").split(home.welcomeHighlight || "\u0000");

  return (
    <>
      <HeroCarousel slides={slides} />
      <NextService site={c.site} variant="bar" />

      {/* welcome + figures */}
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-8" data-anim="">
              <Label>Welcome home</Label>
              <p className="t-title mt-6 text-[clamp(28px,3.3vw,48px)] text-ink">
                {lead}{home.welcomeHighlight ? <em className="text-gold">{home.welcomeHighlight}</em> : null}{rest.join("")}
              </p>
            </div>
            <div className="flex flex-col justify-end gap-6 md:col-span-4" data-anim="">
              <p className="text-[16px] leading-relaxed text-graphite">{(home.welcomeBody || [])[0]}</p>
              <div className="flex flex-wrap gap-3">
                <Btn href="/about" variant="outline">Our story</Btn>
                <Btn href="/leadership" variant="ink">Meet the pastors</Btn>
              </div>
            </div>
          </div>

          <dl className="mt-20 grid grid-cols-2 border-t border-rule md:grid-cols-4">
            {(c.site.stats || []).slice(0, 4).map((s, i) => (
              <div key={s.label} data-anim="" style={{ transitionDelay: `${i * 0.06}s` }}
                className="border-b border-rule py-8 pr-6 md:border-b-0 md:border-r md:pl-8 md:first:pl-0 md:last:border-r-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="t-num block text-[clamp(52px,6vw,88px)] text-ink">
                    <span className="count" data-to={s.value}>{s.value}</span>{s.suffix}
                  </span>
                  <span className="mt-4 block max-w-[24ch] text-[14px] leading-snug text-graphite">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* welcome photographs */}
      <section className="bg-limestone pb-24 md:pb-32">
        <div className="container-grid grid gap-5 md:grid-cols-12">
          <div className="md:col-span-7" data-anim="">
            <Media src={c.media.welcome} caption="Worship at Glory of God Parish, Exeter" className="aspect-[4/3] rounded-[2px]" />
          </div>
          <div className="flex flex-col gap-5 md:col-span-5">
            <div data-anim=""><Media src={c.media.welcome2} className="aspect-[4/3] rounded-[2px]" /></div>
            <div className="rounded-[2px] bg-ink p-8 text-white" data-anim="">
              <Label tone="bright">Our vision</Label>
              <p className="t-title mt-4 text-[clamp(20px,1.8vw,26px)] leading-snug">
                To make heaven, to take as many people with us, and to have a member of RCCG in every family of all nations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* services */}
      <section id="services" className="bg-ink py-24 text-white md:py-32">
        <div className="container-grid">
          <SectionHead dark eyebrow="Service times" title="Two gatherings, *every week.*"
            intro="Doors open half an hour before every service. No dress code, no sign-in — simply come as you are." />
          <div className="mt-16"><ServiceCards site={c.site} /></div>
        </div>
      </section>

      <Marquee items={c.site.marquee || []} />

      {/* start here */}
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Start here" title="Your seat is reserved — *here is your next step.*"
            action={<Btn href="/contact" variant="outline">Plan your visit</Btn>} />
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {(c.pages.startHere || []).map((it, i) => <FeatureCard key={i} item={it} index={i} />)}
          </div>
        </div>
      </section>

      {/* confession */}
      <section className="relative isolate overflow-hidden bg-ink py-28 text-white md:py-40">
        <Media src={c.media.band2} className="absolute inset-0 -z-10 size-full" imgClassName="opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        <div className="container-grid">
          <div className="max-w-[1000px]" data-anim="">
            <Label tone="bright">{home.confessionRef}</Label>
            <p className="t-display mt-8 text-[clamp(32px,4.4vw,64px)] leading-[1.08]">
              <span className="text-gold-bright">&ldquo;</span>{home.confession}<span className="text-gold-bright">&rdquo;</span>
            </p>
          </div>
        </div>
      </section>

      {/* ministries */}
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Our ministries" title="A ministry for *every member* of your family."
            intro="Married or single, men and women of any age, students and children — there is a ministry designed for you."
            action={<Btn href="/ministries" variant="ink">All ministries</Btn>} />
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.ministries.slice(0, 4).map((m, i) => <MinistryCard key={m.slug} item={m} index={i} />)}
          </div>
        </div>
      </section>

      {/* sermons */}
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7"><Player image={c.media.sermonThumb} tag="Live Sunday" href="/live" /></div>
          <div className="md:col-span-5" data-anim="">
            <Label>Sermons &amp; media</Label>
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)] text-ink">Missed Sunday? <em className="text-gold">Catch up in full.</em></h2>
            <p className="t-lede mt-6 text-graphite">Join our Sunday and Wednesday services live on Zoom (meeting ID {c.site.zoomId}), Facebook and
              YouTube — and catch up on past messages on our YouTube channel.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Btn href="/live" variant="ink">Watch live</Btn>
              <Btn href="/sermons" variant="outline">Browse the archive</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* pastors */}
      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-grid grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-5" data-anim="">
            <Media src={c.media.pastorOdewunmi} className="aspect-[4/5] rounded-[2px]" />
          </div>
          <div className="md:col-span-6 md:col-start-7" data-anim="">
            <Label tone="bright">Pastors in charge</Label>
            <h2 className="t-display mt-5 text-[clamp(36px,4.4vw,60px)]">{pastors.name}</h2>
            <p className="t-title mt-8 text-[clamp(22px,2.2vw,30px)] italic leading-snug text-gold-bright">&ldquo;{pastors.quote}&rdquo;</p>
            <p className="mt-7 max-w-[56ch] text-[17px] leading-relaxed text-white/65">{(pastors.body || [])[0]}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Btn href="/leadership" variant="gold">Meet our pastors</Btn>
              <Btn href="/contact" variant="ghost">Book a conversation</Btn>
            </div>
          </div>
        </div>
        {c.testimonies?.length ? (
          <div className="container-grid mt-24">
            <Label tone="bright">Testimonies — what God has done</Label>
            <div className="mt-10"><Testimonies items={c.testimonies} /></div>
          </div>
        ) : null}
      </section>

      {/* events */}
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="What's on" title="Coming up *at the parish.*"
            action={<Btn href="/events" variant="outline">Full calendar</Btn>} />
          <div className="mt-14 border-t border-rule">
            {c.events.slice(0, 4).map((e, i) => <EventCard key={e.id} item={e} index={i} />)}
          </div>
        </div>
      </section>

      {/* gallery */}
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Life at Glory House" title="Moments from *our family.*"
            action={<Btn href="/gallery" variant="ink">Open the gallery</Btn>} />
          <div className="mt-14"><Gallery items={c.gallery.slice(0, 5)} /></div>
        </div>
      </section>

      {/* closing call */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="container-grid">
          <Measure dark />
          <div className="grid gap-12 pt-16 md:grid-cols-12 md:items-end">
            <h2 className="t-display text-[clamp(40px,6vw,92px)] md:col-span-8" data-anim="">
              We would love to meet you <em className="text-gold-bright">this Sunday.</em>
            </h2>
            <div className="md:col-span-4" data-anim="">
              <p className="t-lede text-white/65">{c.site.venue}, {c.site.address1}, {c.site.address2} — 10:00am.</p>
              <div className="mt-8 flex flex-wrap gap-6">
                <ArrowLink href="/contact">Get in touch</ArrowLink>
              </div>
              <a href={c.site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-rule mt-6 inline-block text-[14px] text-gold-bright">Directions to Glory House</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
