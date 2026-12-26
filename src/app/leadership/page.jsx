import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Media from "@/components/Media";
import { Btn, Label, SectionHead } from "@/components/kit";

export const metadata = { title: "Leadership — RCCG Glory of God Parish, Exeter" };

export default async function LeadershipPage() {
  const c = await getContent();
  const l = c.pages.leadership || {};
  const pp = l.parishPastors || {};
  const go = l.generalOverseer || {};
  return (
    <>
      <PageHero crumb="Leadership" heading={l.heading} lede={l.lede} image={c.media.leadershipHero} />

      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5" data-anim="">
            <Media src={c.media.pastorOdewunmi} className="aspect-[4/5] rounded-[22px]" />
          </div>
          <div className="md:col-span-6 md:col-start-7" data-anim="">
            <Label>{pp.role || "Parish pastors"}</Label>
            <h2 className="t-display mt-4 text-[clamp(38px,4.6vw,64px)] text-ink">{pp.name}</h2>
            {pp.quote ? <p className="t-title mt-8 text-[clamp(22px,2vw,28px)] italic leading-snug text-gold">&ldquo;{pp.quote}&rdquo;</p> : null}
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-graphite">
              {(pp.body || []).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {pp.prayer ? (
              <div className="mt-10 rounded-[3px] border-l-[3px] border-gold bg-gold-pale p-6">
                <p className="t-label text-gold">If you are not yet born again, pray this prayer</p>
                <p className="t-title mt-3 text-[20px] italic leading-snug text-ink">&ldquo;{pp.prayer}&rdquo;</p>
                <p className="mt-3 text-[14.5px] text-graphite">If you prayed this from your heart, write to us and we will be in touch to teach you more about the ways of God.</p>
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="/contact" variant="royal">Send us a message</Btn>
              <Btn href={c.site.whatsapp} variant="outline">Chat on WhatsApp</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid grid gap-12 md:grid-cols-12">
          <div className="md:order-2 md:col-span-5 md:col-start-8" data-anim="">
            <Media src={c.media.pastorAdeboye} className="aspect-[4/5] rounded-[22px]" />
          </div>
          <div className="md:col-span-6" data-anim="">
            <Label>{go.role || "General Overseer, RCCG worldwide"}</Label>
            <h2 className="t-display mt-4 text-[clamp(38px,4.6vw,64px)] text-ink">{go.name}</h2>
            {go.lede ? <p className="t-lede mt-8 text-ink/80">{go.lede}</p> : null}
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-graphite">
              {(go.body || []).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      {c.team?.length ? (
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Parish team" title="Serving *alongside.*" />
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {c.team.map((t, i) => (
              <article key={i} data-anim="" style={{ transitionDelay: `${(i % 4) * 0.05}s` }}>
                <Media src={t.image} className="aspect-[4/5] rounded-[22px]" />
                <p className="t-label mt-6 text-gold">{t.role}</p>
                <h3 className="t-title mt-2 text-[24px] text-ink">{t.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite">{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      ) : null}
    </>
  );
}
