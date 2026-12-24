import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import PrayerForm from "@/components/PrayerForm";
import { Label } from "@/components/kit";

export const metadata = {
  title: "Prayer Request — RCCG Glory of God Parish, Exeter",
  description: "Send a prayer request to the RCCG Glory of God Parish prayer team. Answered around the clock."
};

export default async function PrayerPage() {
  const c = await getContent();
  const steps = [
    ["Urgent tonight?", <>Call <a className="link-rule font-[600] text-ink" href={`tel:${c.site.prayerLineTel}`}>{c.site.prayerLine}</a> — the prayer line is answered 24 hours a day, every day of the year.</>],
    ["Confidential requests", "Tick the confidential box and your request goes only to the pastors — never to the wider prayer band."],
    ["Prefer to talk in person?", `${c.site.venue}, ${c.site.address1}, ${c.site.address2}. Come before or after any service.`],
  ];
  return (
    <>
      <PageHero crumb="Prayer request" heading="Tell us what *to pray about.*" image={c.media.prayerHero}
        lede="Our prayer band stands in the gap day and night. Nothing you send leaves the parish." />
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5" data-anim="">
            <Label>How it works</Label>
            <h2 className="t-display mt-5 text-[clamp(32px,3.8vw,54px)] text-ink">Someone will pray, <em className="text-gold">and someone will reply.</em></h2>
            <p className="t-lede mt-6 text-graphite">Every request is read by the pastors and passed to the prayer band the same day. You will hear back within 24 hours.</p>
            <ol className="mt-10 border-t border-rule">
              {steps.map(([h, b], i) => (
                <li key={h} className="grid grid-cols-[40px_1fr] gap-4 border-b border-rule py-6">
                  <span className="t-figure pt-0.5 text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <div><p className="t-sub text-[17px] text-ink">{h}</p><p className="mt-2 text-[15px] leading-relaxed text-graphite">{b}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:col-span-6 md:col-start-7" data-anim="">
            <div className="rounded-[3px] border border-rule bg-chalk p-7 md:p-10">
              <Label>Send a request</Label>
              <div className="mt-6"><PrayerForm compact /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
