import Link from "next/link";
import { getContent } from "@/lib/content";
import HeroCarousel from "@/components/HeroCarousel";
import NextService from "@/components/NextService";
import Marquee from "@/components/Marquee";
import Ribbon from "@/components/Ribbon";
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
      <Ribbon words={c.site.ribbon} />

      {/* welcome + figures */}
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-8" data-anim="">
              <Label>Welcome home</Label>
              <p className="t-title mt-6 text-[clamp(28px,3.3vw,48px)] text-ink">
                {lead}{home.welcomeHighlight ? <em className="grad-text">{home.welcomeHighlight}</em> : null}{rest.join("")}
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
                    <span className="count" data-to={s.value}>{s.value}</span><span className="grad-text">{s.suffix}</span>
                  </span>
                  <span className="mt-4 block max-w-[24ch] text-[14px] leading-snug text-graphite">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* welcome photographs — Figma collage with floating badges */}
      <section className="bg-limestone pb-24 md:pb-32">
        <div className="container-grid grid items-center gap-10 md:grid-cols-12">
          <div className="relative md:col-span-7" data-anim="">
            <Media src={c.media.welcome} caption="Sunday at Glory House, Exeter" className="aspect-[4/3] rounded-[28px] shadow-[0_40px_80px_-40px_rgba(16,12,34,0.55)]" />
            <div className="float-badge absolute -top-5 right-5 flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 shadow-[0_18px_40px_-16px_rgba(16,12,34,0.45)] md:right-8">
              <span className="chip chip-flame !size-8 !rounded-full"><svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /></svg></span>
              <span className="text-[13px] font-[700] text-ink">You belong here</span>
            </div>
            <div className="float-badge slow absolute -bottom-8 -left-2 hidden w-[42%] overflow-hidden rounded-[22px] border-[6px] border-limestone shadow-[0_30px_60px_-30px_rgba(16,12,34,0.6)] sm:block md:-left-8">
              <Media src={c.media.welcome2} className="aspect-[4/3]" />
            </div>
          </div>
          <div className="flex flex-col gap-5 md:col-span-5">
            <div className="relative overflow-hidden rounded-[26px] bg-ink p-8 text-white md:p-10" data-anim="">
              <div className="aurora opacity-80" />
              <Label tone="bright">Our vision</Label>
              <p className="t-title mt-5 text-[clamp(21px,1.9vw,28px)] leading-snug">
                To make heaven, to take as many people with us, and to have a member of RCCG in every family of <em className="grad-text">all nations.</em>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5" data-anim="">
              <div className="rounded-[22px] border border-rule bg-white p-6">
                <span className="chip chip-violet"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 11a3 3 0 1 0 0-6M21 20a5 5 0 0 0-4-4.9" /></svg></span>
                <p className="mt-4 text-[15px] font-[650] text-ink">Every nation</p>
                <p className="mt-1 text-[13.5px] leading-snug text-graphite">Families from across Africa, the UK and beyond.</p>
              </div>
              <div className="rounded-[22px] border border-rule bg-white p-6">
                <span className="chip chip-sky"><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2zM8 8h6" /></svg></span>
                <p className="mt-4 text-[15px] font-[650] text-ink">Rooted in the Word</p>
                <p className="mt-1 text-[13.5px] leading-snug text-graphite">Bible study every Wednesday at 6:30pm.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* services */}
      <section id="services" className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="aurora" />
        <div className="container-grid">
          <SectionHead dark eyebrow="Worship with us" title="Times we come *alive together.*"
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
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)] text-ink">Missed Sunday? <em className="grad-text">Catch up in full.</em></h2>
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
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="aurora" />
        <div className="container-grid grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-5" data-anim="">
            <div className="glow-frame mx-auto max-w-[520px]">
              <Media src={c.media.pastorOdewunmi} className="aspect-[4/5] rounded-[23px]" />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7" data-anim="">
            <Label tone="bright">Pastors in charge</Label>
            <h2 className="t-display mt-5 text-[clamp(36px,4.4vw,60px)]">{pastors.name}</h2>
            <p className="t-title mt-8 text-[clamp(22px,2.2vw,30px)] italic leading-snug"><span className="grad-text">&ldquo;{pastors.quote}&rdquo;</span></p>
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
      <section className="bg-[linear-gradient(180deg,#fbf8f4_0%,#f3edff_100%)] py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="What's on" title="Coming up at *Glory of God.*"
            intro="Save the dates — and bring someone with you. You're always welcome."
            action={<Btn href="/events" variant="outline">Full calendar</Btn>} />
          <div className="mt-14 space-y-3">
            {c.events.slice(0, 4).map((e, i) => <EventCard key={e.id} item={e} index={i} />)}
          </div>
        </div>
      </section>

      {/* gallery */}
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Life at Glory House" title="Moments from *our family.*"
            action={<Btn href="/gallery" variant="ink">Open the gallery</Btn>} />
          <div className="mt-14"><Gallery items={c.gallery.slice(0, 10)} /></div>
        </div>
      </section>

      {/* plan your visit — Figma closing card with map */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="aurora" />
        <div className="container-grid">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7" data-anim="">
              <Label tone="bright">Plan your visit</Label>
              <h2 className="t-display mt-6 text-[clamp(40px,6vw,92px)]">We&apos;d love to <em className="grad-text">meet you</em> this Sunday.</h2>
            </div>
            <p className="t-lede text-white/65 md:col-span-5" data-anim="">Walking in for the first time is the hardest part — we have made everything else easy. Doors open from 9:30am.</p>
          </div>
          <div className="mt-14 grid overflow-hidden rounded-[28px] border border-white/10 bg-white text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] md:grid-cols-2" data-anim="">
            <div className="grid content-start gap-6 p-7 sm:grid-cols-2 md:p-10">
              {[
                ["chip-flame", "Glory House", `${c.site.address1}, ${c.site.address2}`],
                ["chip-violet", "Service times", "Sunday 10:00am · Wednesday 6:30pm Bible study"],
                ["chip-sky", "Church bus", c.site.busPickup ? `Need a lift? Call ${c.site.busPickup}` : "Ask us about a lift to church"],
                ["chip-rose", "Little ones", "Children's church and Sunday School every week"],
              ].map(([chip, title, text]) => (
                <div key={title} className="flex gap-4">
                  <span className={`chip ${chip} shrink-0`}><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" /><circle cx="12" cy="11" r="2" /></svg></span>
                  <div><p className="text-[15px] font-[700]">{title}</p><p className="mt-1 text-[14px] leading-snug text-graphite">{text}</p></div>
                </div>
              ))}
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <Btn href="/contact" variant="gold">Let us know you&apos;re coming</Btn>
                <Btn href={c.site.mapsUrl} variant="outline" external>Get directions</Btn>
              </div>
            </div>
            <div className="relative min-h-[340px] bg-limestone-dim">
              <iframe title="Map to Glory House, Exeter" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 grayscale-[25%]"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(`${c.site.venue}, ${c.site.address1}, ${c.site.address2}`)}&z=16&output=embed`} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
