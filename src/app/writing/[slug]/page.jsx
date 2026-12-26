import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import Media from "@/components/Media";
import Markdown from "@/components/Markdown";
import { FeatureCard } from "@/components/Cards";
import { Label, Measure } from "@/components/kit";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = await getContent();
  const b = c.blog.find((x) => x.slug === slug);
  return { title: b ? `${b.title} — RCCG Glory of God Parish, Exeter` : "Article", description: b?.excerpt };
}

const fmt = (d) => { try { return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); } catch { return d; } };

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const c = await getContent();
  const b = c.blog.find((x) => x.slug === slug);
  if (!b) notFound();
  const others = c.blog.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="bg-ink pb-16 pt-20 text-white md:pt-28">
        <div className="container-grid max-w-[1000px]">
          <Link href="/sermons#writing" className="link-rule text-[13.5px] text-white/60">From the parish</Link>
          <h1 className="t-display mt-8 text-[clamp(36px,5.4vw,72px)]">{b.title}</h1>
          <p className="mt-8 text-[14px] text-white/50">RCCG Glory of God Parish, Exeter · {fmt(b.date)}</p>
        </div>
      </section>
      <div className="bg-ink"><div className="container-grid max-w-[1200px]"><Media src={b.image} className="aspect-[21/9] rounded-[22px]" priority /></div></div>
      <article className="bg-limestone pb-24 pt-12 md:pb-32">
        <div className="container-grid max-w-[760px]">
          <Markdown source={b.body} className="[&>p:first-child]:mt-0 [&>p:first-child]:text-[20px] [&>p:first-child]:text-ink/80" />
        </div>
      </article>
      {others.length ? (
        <section className="bg-chalk py-20 md:py-28">
          <div className="container-grid">
            <Measure />
            <Label className="mt-10">Keep reading</Label>
            <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o, i) => <FeatureCard key={o.slug} index={i} item={{ title: o.title, body: o.excerpt, tag: fmt(o.date), image: o.image, href: `/writing/${o.slug}` }} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
