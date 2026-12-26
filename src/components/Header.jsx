"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "@/lib/navigation";
import Media from "./Media";
import { Btn, Label, cn } from "./kit";

export default function Header({ site, media = {} }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (setOpen(null), setMobile(false));
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); };
  }, []);

  if (pathname?.startsWith("/admin")) return <AdminBar site={site} />;

  const overlay = pathname === "/";
  const clear = overlay && !scrolled && !open && !mobile;
  const group = navigation.find((g) => g.label === open && g.links.length);
  const isActive = (g) => pathname === g.href || pathname.startsWith(`${g.href}/`) || g.links.some((l) => l.href === pathname);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setOpen(null)}>
        {/* utility bar */}
        <div className={cn("border-b border-white/10 transition-colors duration-500", clear ? "bg-transparent" : "bg-ink")}>
          <div className="container-grid flex h-10 items-center justify-between gap-6 text-[12.5px]" style={{ fontWeight: 560 }}>
            <p className="text-white/55">
              <span className="text-white">Sunday 10:00am</span>
              <span className="mx-2.5 text-white/25">·</span>
              <span className="text-white">Wednesday 6:30pm</span>
              <span className="ml-2.5 hidden text-white/45 sm:inline">— {site?.venue}, {site?.address1}</span>
            </p>
            <div className="hidden items-center gap-5 text-white/50 md:flex">
              <span>24/7 prayer line</span>
              <a href={`tel:${site?.prayerLineTel}`} className="t-figure text-white/80 hover:text-white">{site?.prayerLine}</a>
              <span aria-hidden className="h-3 w-px bg-white/15" />
              <a href={`mailto:${site?.email}`} className="hover:text-white">{site?.email}</a>
            </div>
          </div>
        </div>

        {/* main bar */}
        <div className={cn("relative border-b border-white/10 transition-colors duration-500", clear ? "bg-transparent" : "bg-ink/95 backdrop-blur-xl")}>
          <div className="container-grid flex h-[84px] items-center justify-between gap-6">
            <Link href="/" aria-label={`${site?.name || "RCCG Glory of God Parish"} — home`} className="shrink-0">
              <span className="flex items-center gap-3">
                <BrandMark height={62} />
                <span className="hidden flex-col leading-tight text-white 2xl:flex">
                  <span className="text-[14px] font-[700]">Glory of God Parish</span>
                  <span className="text-[11px] font-[600] uppercase tracking-[.2em] text-white/55">Exeter · UK</span>
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center">
                {navigation.map((g) => (
                  <li key={g.label}>
                    <Link
                      href={g.href}
                      onMouseEnter={() => setOpen(g.links.length ? g.label : null)}
                      onFocus={() => setOpen(g.links.length ? g.label : null)}
                      aria-expanded={g.links.length ? open === g.label : undefined}
                      className={cn("relative flex items-center gap-1.5 px-3.5 py-[27px] text-[14px] transition-colors xl:px-4",
                        isActive(g) || open === g.label ? "text-white" : "text-white/60 hover:text-white")}
                      style={{ fontWeight: 540 }}
                    >
                      {g.label}
                      {g.links.length > 0 && (
                        <ChevronDown aria-hidden className={cn("size-3 opacity-50 transition-transform duration-300", open === g.label && "rotate-180 opacity-100")} />
                      )}
                      {isActive(g) && <span aria-hidden className="absolute inset-x-3.5 bottom-0 h-[2px] bg-gold-bright" />}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contact" onMouseEnter={() => setOpen(null)} style={{ fontWeight: 540 }}
                    className={cn("relative block px-3.5 py-[27px] text-[14px] transition-colors", pathname === "/contact" ? "text-white" : "text-white/60 hover:text-white")}>
                    Contact
                    {pathname === "/contact" && <span aria-hidden className="absolute inset-x-3.5 bottom-0 h-[2px] bg-gold-bright" />}
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Btn href="/give" variant="ghost" size="sm">Give</Btn>
              <Btn href="/live" variant="gold" size="sm">
                <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-white/70" /><span className="relative inline-flex size-2 rounded-full bg-white" /></span>
                Watch live
              </Btn>
            </div>

            <button type="button" onClick={() => setMobile((v) => !v)} aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}
              className="inline-flex size-10 items-center justify-center rounded-[3px] border border-white/20 text-white lg:hidden">
              {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {/* mega menu */}
          <AnimatePresence>
            {group && (
              <motion.div key={group.label} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-ink lg:block">
                <div className="container-grid grid grid-cols-12 gap-10 py-10">
                  <div className="col-span-3">
                    <Media src={media[group.image]} className="aspect-[5/4] rounded-[3px]" />
                    <p className="t-sub mt-5 text-[17px] leading-snug text-white">{group.intro}</p>
                    <Link href={group.href} className="link-rule mt-4 inline-block text-[14px] text-gold-bright">Go to {group.label}</Link>
                  </div>
                  <ul className="col-span-9 grid grid-cols-2 gap-x-10 self-start xl:grid-cols-3">
                    {group.links.map((l) => (
                      <li key={l.href + l.label} className="border-b border-white/[0.07]">
                        <Link href={l.href} className="group block py-4">
                          <span className="block text-[15px] text-white transition-colors group-hover:text-gold-bright" style={{ fontWeight: 580 }}>{l.label}</span>
                          <span className="mt-1 block text-[13px] leading-snug text-white/45">{l.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* mobile */}
        <AnimatePresence>
          {mobile && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
              className="fixed inset-x-0 bottom-0 top-[114px] z-40 overflow-y-auto bg-ink lg:hidden">
              <nav aria-label="Mobile" className="container-grid pb-16 pt-4">
                {navigation.map((g) => g.links.length === 0 ? (
                  <Link key={g.label} href={g.href} className="t-sub block border-b border-white/10 py-4 text-[22px] text-white">{g.label}</Link>
                ) : (
                  <details key={g.label} className="group border-b border-white/10">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4">
                      <span className="t-sub text-[22px] text-white">{g.label}</span>
                      <ChevronDown className="size-5 text-white/40 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-4">
                      {g.links.map((l) => (
                        <li key={l.href + l.label}><Link href={l.href} className="block py-2.5 text-[15px] text-white/65">{l.label}</Link></li>
                      ))}
                    </ul>
                  </details>
                ))}
                <Link href="/contact" className="t-sub block border-b border-white/10 py-4 text-[22px] text-white">Contact</Link>
                <div className="mt-8 flex flex-col gap-3">
                  <Btn href="/live" variant="gold" className="w-full">Watch live</Btn>
                  <Btn href="/give" variant="ghost" className="w-full">Give online</Btn>
                </div>
                <div className="mt-10 space-y-1 text-[14px] text-white/55">
                  <Label tone="light">{site?.venue}</Label>
                  <p className="pt-2">{site?.address1}, {site?.address2}</p>
                  <p>Prayer line <a className="text-white" href={`tel:${site?.prayerLineTel}`}>{site?.prayerLine}</a></p>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {!overlay && <div aria-hidden className="h-[114px] bg-ink" />}
    </>
  );
}

function AdminBar({ site }) {
  return (
    <header className="bg-ink">
      <div className="container-grid flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <BrandMark height={40} />
        </Link>
        <Link href="/" className="text-[13.5px] text-white/60 hover:text-white">Back to the website</Link>
      </div>
    </header>
  );
}
