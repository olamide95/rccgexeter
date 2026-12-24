import Link from "next/link";
import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Player from "@/components/Player";
import NextService from "@/components/NextService";
import { Label } from "@/components/kit";

export const metadata = { title: "Watch Live — RCCG Glory of God Parish, Exeter" };

export default async function LivePage() {
  const c = await getContent();
  const embed = c.media.liveEmbed;
  return (
    <>
      <PageHero crumb="Watch live" heading="Join us *from anywhere.*" image={c.media.liveThumb}
        lede="Sunday 10:00am and Wednesday 6:00pm, London time. Wherever you are, there is a seat." />
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="container-grid">
          <Player image={c.media.liveThumb} tag="Live stream" embed={embed} href={c.site.socials?.youtube || "/sermons"} className="mx-auto max-w-[1100px]" />
          <div className="mx-auto mt-10 grid max-w-[1100px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[["Zoom", `Meeting ID ${c.site.zoomId}`, c.site.zoomUrl], ["YouTube", "RCCG Glory of God Exeter", c.site.socials?.youtube], ["Facebook", "glory.exeterrccg", c.site.socials?.facebook], ["Instagram", "@rccgexeteruk", c.site.socials?.instagram]].map(([n, d, u]) => (
              <a key={n} href={u} target="_blank" rel="noopener noreferrer" data-anim=""
                className="group flex items-center justify-between rounded-[3px] border border-white/12 px-6 py-5 transition hover:border-gold-bright hover:bg-white/[0.03]">
                <span><span className="t-sub block text-[17px] text-white">{n}</span><span className="mt-1 block text-[13px] text-white/50">{d}</span></span>
                <span className="text-gold-bright transition-transform group-hover:translate-x-1">→</span>
              </a>
            ))}
          </div>
          <dl className="mx-auto mt-16 grid max-w-[1100px] border-t border-white/12 md:grid-cols-3">
            <div className="border-b border-white/12 py-8 md:border-b-0 md:border-r md:pr-8" data-anim="">
              <dt><Label tone="bright">Next stream</Label></dt>
              <dd className="t-title mt-4 text-[24px]"><NextService site={c.site} variant="plain" /></dd>
              <p className="mt-2 text-[13.5px] text-white/45">All times are Europe/London.</p>
            </div>
            <div className="border-b border-white/12 py-8 md:border-b-0 md:border-r md:px-8" data-anim="">
              <dt><Label tone="bright">Prayer during the service</Label></dt>
              <dd className="t-title t-figure mt-4 text-[24px]">{c.site.prayerLine}</dd>
              <p className="mt-2 text-[13.5px] text-white/45">Call in and someone will pray with you live.</p>
            </div>
            <div className="py-8 md:pl-8" data-anim="">
              <dt><Label tone="bright">Missed it?</Label></dt>
              <dd className="t-title mt-4 text-[24px]">The full archive</dd>
              <Link href="/sermons" className="link-rule mt-3 inline-block text-[14px] text-gold-bright">Browse past services</Link>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
