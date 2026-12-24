"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Label, Measure } from "./kit";

const columns = [
  { title: "The parish", links: [["About us", "/about"], ["Leadership", "/leadership"], ["Ministries", "/ministries"], ["Events", "/events"], ["Contact", "/contact"]] },
  { title: "Media", links: [["Watch live", "/live"], ["Sermons", "/sermons"], ["Gallery", "/gallery"]] },
  { title: "Get involved", links: [["Prayer request", "/prayer"], ["Give online", "/give"], ["Plan a visit", "/contact"]] },
];

const icons = {
  Facebook: "M13 22v-8h3l1-4h-4V8c0-1.1.3-1.8 1.9-1.8H17V2.8C16.4 2.7 15.3 2.6 14 2.6c-2.8 0-4.6 1.7-4.6 4.8V10H6v4h3.4v8H13z",
  YouTube: "M23 12s0-3.4-.4-5c-.2-.9-.9-1.6-1.8-1.8C19.1 4.8 12 4.8 12 4.8s-7.1 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 8.6 1 12 1 12s0 3.4.4 5c.2.9.9 1.6 1.8 1.8 1.7.4 8.8.4 8.8.4s7.1 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-5 .4-5zM9.8 15.4V8.6l6 3.4-6 3.4z",
  Instagram: "M12 2.2c3.2 0 3.6 0 4.9.1 3.2.1 4.7 1.7 4.8 4.8.1 1.3.1 1.6.1 4.9s0 3.6-.1 4.9c-.1 3.1-1.6 4.7-4.8 4.8-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.2-.1-4.7-1.7-4.8-4.8C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9C2.4 3.9 3.9 2.4 7.1 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
};

export default function Footer({ site }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const year = new Date().getFullYear();
  const socials = [["Facebook", site?.socials?.facebook], ["YouTube", site?.socials?.youtube], ["Instagram", site?.socials?.instagram]];
  return (
    <footer className="bg-ink text-white/65">
      <div className="container-grid">
        <div className="grid gap-x-12 gap-y-14 pb-14 pt-16 md:grid-cols-12">
          <div className="md:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-white.png" alt={site?.name} className="h-12 w-auto" />
            <p className="mt-7 max-w-[38ch] text-[15px] leading-[1.7]">
              An arm of the Redeemed Christian Church of God, commissioned to preach the gospel of Jesus Christ and to meet the
              needs of Exeter and its environs.
            </p>
            <div className="mt-8 flex gap-2">
              {socials.map(([name, url]) => (
                <a key={name} href={url || "#"} aria-label={name} target="_blank" rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-bright hover:text-gold-bright">
                  <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor"><path d={icons[name]} /></svg>
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <nav key={col.title} className="md:col-span-2" aria-label={col.title}>
              <Label tone="light">{col.title}</Label>
              <ul className="mt-5 space-y-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-[14.5px] transition-colors hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="md:col-span-2">
            <Label tone="light">Find us</Label>
            <address className="mt-5 not-italic text-[14.5px] leading-[1.75]">
              <span className="text-white">{site?.venue}</span><br />{site?.address1}<br />{site?.address2}
            </address>
            <p className="mt-4 text-[14.5px] leading-[1.75]">Sunday 10:00am<br />Wednesday 6:00pm<br />Last Friday 10:00pm (Zoom)</p>
            <a href={site?.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-rule mt-4 inline-block text-[14px] text-gold-bright">Get directions</a>
          </div>
        </div>
        <Measure dark />
        <div className="flex flex-col gap-3 py-7 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <span>© {year} {site?.name}. A parish of the Redeemed Christian Church of God.</span>
          <span className="flex gap-6">
            <a href={`tel:${site?.landlineTel}`} className="hover:text-white">Church {site?.landline}</a>
            <a href={`tel:${site?.officeTel}`} className="hover:text-white">Office {site?.office}</a>
            <Link href="/contact" className="hover:text-white">Safeguarding</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
