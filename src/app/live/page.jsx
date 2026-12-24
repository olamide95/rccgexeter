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
          <Player image={c.media.liveThumb} tag="Live stream" embed={embed} href="/sermons" className="mx-auto max-w-[1100px]" />
          {!embed && (
            <p className="mx-auto mt-5 max-w-[1100px] text-[13.5px] text-white/45">
              Add the YouTube or Facebook embed link to <code>liveEmbed</code> in the admin panel and this player goes live.
            </p>
          )}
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
