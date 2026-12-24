import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import Accordion from "@/components/Accordion";
import { EventCard } from "@/components/Cards";
import { Label } from "@/components/kit";

export const metadata = { title: "Events — RCCG Glory of God Parish, Exeter" };

export default async function EventsPage() {
  const c = await getContent();
  return (
    <>
      <PageHero crumb="Events" heading="What's on at *Glory House.*" image={c.media.eventsHero}
        lede="Services, conventions, outreach days and the quieter gatherings in between." />
      <section className="bg-limestone py-20 md:py-28">
        <div className="container-grid border-t border-rule">
          {c.events.map((e, i) => <EventCard key={e.id} item={e} index={i} />)}
        </div>
      </section>
      <section className="bg-ink py-24 text-white md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4" data-anim="">
            <Label tone="bright">Weekly rhythm</Label>
            <h2 className="t-display mt-5 text-[clamp(34px,4.4vw,60px)]">The shape of <em className="text-gold-bright">our week.</em></h2>
            <p className="t-lede mt-6 text-white/65">Beyond the calendar, these are the gatherings you can count on every single week.</p>
          </div>
          <div className="md:col-span-8"><Accordion items={c.pages.weeklyRhythm || []} dark /></div>
        </div>
      </section>
    </>
  );
}
