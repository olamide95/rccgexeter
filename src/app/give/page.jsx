import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { FeatureCard } from "@/components/Cards";
import { SectionHead } from "@/components/kit";

export const metadata = { title: "Give — RCCG Glory of God Parish, Exeter" };

export default async function GivePage() {
  const c = await getContent();
  const g = c.pages.give || {};
  const bank = c.site.giving || {};
  const rows = [
    { t: "Account name", v: bank.accountName, d: "Bank transfer or standing order" },
    { t: "Sort code", v: bank.sortCode, d: "UK domestic transfers" },
    { t: "Account number", v: bank.accountNumber, d: "Please add your name as the reference" },
    { t: "Gift Aid", v: bank.giftAid, d: "UK taxpayers can add 25p to every £1 given" },
  ];
  return (
    <>
      <PageHero crumb="Give" heading={g.heading} lede={g.lede} image={c.media.giveHero} />
      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Ways to give" title="Give once, or set up *a standing order.*" intro={bank.note} />
          <dl className="mt-16 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {rows.map((r, i) => (
              <div key={r.t} data-anim="" style={{ transitionDelay: `${i * 0.06}s` }}
                className="border-b border-rule py-9 pr-6 lg:border-b-0 lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
                <dt className="t-label text-gold">{r.t}</dt>
                <dd>
                  <span className="t-title t-figure mt-4 block text-[clamp(24px,2.2vw,32px)] text-ink">{r.v}</span>
                  <span className="mt-3 block text-[14px] text-graphite">{r.d}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-chalk py-24 md:py-32">
        <div className="container-grid">
          <SectionHead eyebrow="Where it goes" title="Every gift does *something specific.*" />
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {(g.uses || []).map((u, i) => <FeatureCard key={i} index={i} item={{ title: u.title, body: u.body, tag: u.tag, image: u.image }} />)}
          </div>
        </div>
      </section>
      <CtaBand title={<>Questions about giving <em className="text-gold-bright">or Gift Aid?</em></>}
        text="The parish office will gladly help with standing orders, Gift Aid declarations and receipts." label="Ask the parish office" href="/contact" />
    </>
  );
}
