import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import { MinistryCard } from "@/components/Cards";
import CtaBand from "@/components/CtaBand";

export const metadata = { title: "Ministries — RCCG Glory of God Parish, Exeter" };

export default async function MinistriesPage() {
  const c = await getContent();
  return (
    <>
      <PageHero crumb="Ministries" heading="Find *your people.*" image={c.media.ministriesHero}
        lede="Every ministry here is open. You do not need an invitation — only an interest." />
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.ministries.map((m, i) => <MinistryCard key={m.slug} item={m} index={i} />)}
        </div>
      </section>
      <CtaBand title={<>Not sure where <em className="text-gold-bright">you fit?</em></>}
        text="Tell us a little about yourself and we will point you to the ministry that suits you best." label="Talk to us" href="/contact" />
    </>
  );
}
