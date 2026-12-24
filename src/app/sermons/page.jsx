import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Player from "@/components/Player";
import { SermonRow, FeatureCard } from "@/components/Cards";
import { Btn, Label, SectionHead } from "@/components/kit";

export const metadata = { title: "Sermons — RCCG Glory of God Parish, Exeter" };

const ytId = (u = "") => (u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1];
const fmt = (d) => { try { return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch { return d; } };

export default async function SermonsPage() {
  const c = await getContent();
  const latest = c.sermons[0];
  const id = ytId(latest?.videoUrl);
  return (
    <>
      <PageHero crumb="Sermons & media" heading="The word, *whenever you need it.*" image={c.media.sermonsHero}
        lede="Messages from Glory of God Parish, streamed live and kept on our YouTube channel for you to revisit." />

      <section className="bg-ink py-24 text-white md:py-28">
        <div className="container-grid grid items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <Player image={latest?.image || c.media.sermonThumb} tag="Featured message" embed={id ? `https://www.youtube.com/embed/${id}` : ""} href="/live" />
          </div>
          {latest && (
            <div className="md:col-span-4" data-anim="">
              <Label tone="bright">Featured message</Label>
              <h2 className="t-display mt-5 text-[clamp(30px,3.4vw,48px)]">{latest.title}</h2>
              <p className="mt-5 text-[15px] text-white/60">{latest.speaker}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn href={c.site.socials?.youtube} variant="gold">YouTube channel</Btn>
                <Btn href="/live" variant="ghost">Watch live</Btn>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Archive" title="More *messages.*" action={<Btn href={c.site.socials?.youtube} variant="royal">See all on YouTube</Btn>} />
          <div className="mt-12 border-t border-rule">
            {c.sermons.map((s, i) => <SermonRow key={s.id} item={s} index={i} />)}
          </div>
        </div>
      </section>

      {c.blog?.length ? (
        <section id="writing" className="scroll-mt-32 bg-chalk py-24 md:py-32">
          <div className="container-grid">
            <SectionHead eyebrow="From the parish" title="Words for *the week.*" />
            <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {c.blog.map((b, i) => (
                <FeatureCard key={b.slug} index={i} item={{ title: b.title, body: b.excerpt, tag: fmt(b.date), image: b.image, href: `/writing/${b.slug}` }} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
