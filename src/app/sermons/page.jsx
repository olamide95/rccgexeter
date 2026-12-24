import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Player from "@/components/Player";
import { SermonRow, FeatureCard } from "@/components/Cards";
import { Btn, Label, SectionHead } from "@/components/kit";

export const metadata = { title: "Sermons — RCCG Glory of God Parish, Exeter" };

export default async function SermonsPage() {
  const c = await getContent();
  const latest = c.sermons[0];
  return (
    <>
      <PageHero crumb="Sermons" heading="The word, *whenever you need it.*" image={c.media.sermonsHero}
        lede="Every message preached at Glory House, streamed live and kept for you to revisit." />

      <section className="bg-ink py-24 text-white md:py-28">
        <div className="container-grid grid items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-8"><Player image={c.media.sermonThumb} tag="Latest message" href="/live" /></div>
          {latest && (
            <div className="md:col-span-4" data-anim="">
              <Label tone="bright">Latest message</Label>
              <h2 className="t-display mt-5 text-[clamp(30px,3.4vw,48px)]">{latest.title}</h2>
              <p className="mt-5 text-[15px] text-white/60">{latest.speaker} · {latest.day} {latest.year}</p>
              <Btn href="/live" variant="gold" className="mt-8">Watch now</Btn>
            </div>
          )}
        </div>
      </section>

      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Archive" title="Every *message.*" />
          <div className="mt-12 border-t border-rule">
            {c.sermons.map((s, i) => <SermonRow key={s.id} item={s} index={i} />)}
          </div>
        </div>
      </section>

      {c.blog?.length ? (
        <section className="bg-chalk py-24 md:py-32">
          <div className="container-grid">
            <SectionHead eyebrow="From the parish" title="Latest *writing.*" />
            <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {c.blog.map((b, i) => (
                <FeatureCard key={b.slug} index={i} item={{ title: b.title, body: b.excerpt, tag: b.date, image: b.image, href: "/sermons" }} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
