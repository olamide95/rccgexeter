import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Btn, Label } from "@/components/kit";

export const metadata = { title: "Contact — RCCG Glory of God Parish, Exeter" };

export default async function ContactPage() {
  const c = await getContent();
  const s = c.site;
  const blocks = [
    ["Visit us", <>{s.venue}<br />{s.address1}<br />{s.address2}<br /><a className="text-gold hover:underline" href={`tel:${s.landlineTel}`}>{s.landline}</a></>],
    ["Call us", <><a className="hover:text-gold" href={`tel:${s.prayerLineTel}`}>{s.prayerLine}</a><br /><span className="text-graphite">24/7 prayer line</span><br /><a className="hover:text-gold" href={`tel:${s.officeTel}`}>{s.office}</a><br /><span className="text-graphite">Parish office &amp; WhatsApp</span></>],
    ["Service times", <>Sunday 10:00am<br />Wednesday 6:30pm<br />Last Friday vigil 10:00pm<br /><span className="text-graphite">Zoom ID {s.zoomId}</span></>],
    ["Write to us", <><a className="hover:text-gold" href={`mailto:${s.email}`}>{s.email}</a><br /><span className="text-graphite">Correspondence:</span><br />{s.correspondence}</>],
  ];
  return (
    <>
      <PageHero crumb="Contact" heading="We would love *to hear from you.*" image={c.media.contactHero}
        lede="Prayer requests, first visits, joining a ministry or a question about giving — this reaches the right person." />

      <section className="bg-chalk">
        <div className="container-grid grid sm:grid-cols-2 lg:grid-cols-4">
          {blocks.map(([h, b], i) => (
            <div key={h} data-anim="" style={{ transitionDelay: `${i * 0.06}s` }}
              className="border-b border-rule py-10 pr-6 lg:border-b-0 lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
              <Label>{h}</Label>
              <p className="mt-4 text-[16px] leading-[1.75] text-ink">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-limestone py-24 md:py-32">
        <div className="container-grid grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5" data-anim="">
            <Label>Send a message</Label>
            <h2 className="t-display mt-5 text-[clamp(32px,3.8vw,54px)] text-ink">We reply <em className="grad-text">within 24 hours.</em></h2>
            <p className="t-lede mt-6 text-graphite">Plan a visit, book the church bus, ask for prayer or speak to a pastor. Your message goes straight to the right person.</p>
            <div className="relative mt-10 overflow-hidden rounded-[3px] bg-ink">
              <svg viewBox="0 0 640 400" role="img" aria-label="Map showing Glory House on Northernhay Street, Exeter" className="block w-full">
                <rect width="640" height="400" fill="#1a2049" />
                <g stroke="#262d62" strokeWidth="16" fill="none"><path d="M-20 130 H660" /><path d="M-20 300 H660" /><path d="M140 -20 V420" /><path d="M460 -20 V420" /></g>
                <g stroke="#20275a" strokeWidth="7" fill="none"><path d="M-20 215 H660" /><path d="M300 -20 V420" /><path d="M-20 55 H660" /><path d="M560 -20 V420" /></g>
                <path d="M40 40 h150 v70 H40z" fill="#24406a" opacity=".8" /><path d="M400 310 h180 v80 H400z" fill="#24406a" opacity=".8" />
                <circle cx="300" cy="215" r="46" fill="#e8b44a" fillOpacity=".18">
                  <animate attributeName="r" values="34;58;34" dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="fill-opacity" values=".32;.04;.32" dur="3.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="300" cy="215" r="15" fill="#e8b44a" /><circle cx="300" cy="215" r="6" fill="#121735" />
                <text x="326" y="206" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="15" fill="#fff" fontWeight="600">Glory House</text>
                <text x="326" y="226" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="12" fill="#b9b3a7">37 Northernhay Street</text>
                <text x="48" y="88" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="12" fill="#8a857b">Northernhay Gardens</text>
                <text x="410" y="358" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="12" fill="#8a857b">Cathedral Green</text>
              </svg>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 text-[13.5px] text-white/65">
                <span>Need a lift? Free church bus pickup around Exeter — call <a className="text-white" href={`tel:${s.busPickupTel}`}>{s.busPickup}</a></span>
                <Btn href={s.mapsUrl} variant="gold" size="sm">Open in Maps</Btn>
              </div>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7" data-anim="">
            <div className="rounded-[3px] border border-rule bg-chalk p-7 md:p-10"><ContactForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
