"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X, Plus } from "lucide-react";

/** Photo grid with a full-screen viewer. `feature` gives a varied, editorial grid. */
export default function Gallery({ items = [], feature = false }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const onKey = (e) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open !== null ? "hidden" : "";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, items.length]);

  return (
    <>
      {/* aligned bento grid: each group of five = one large tile + four small, so every row lines up */}
      <div className="grid grid-flow-dense auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:auto-rows-[230px] md:grid-cols-4">
        {items.map((g, i) => {
          const full = items.length - (items.length % 5);
          const big = i < full && i % 5 === 0;
          const right = Math.floor(i / 5) % 2 === 1;
          return (
            <button key={g.id || i} type="button" onClick={() => setOpen(i)} aria-label={`Open ${g.caption}`} data-anim=""
              style={{ transitionDelay: `${(i % 5) * 0.05}s` }}
              className={`group relative overflow-hidden rounded-[22px] bg-limestone-dim text-left ${big ? `col-span-2 row-span-2 ${right ? "md:col-start-3" : ""}` : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.caption || ""} loading="lazy" style={{ objectPosition: "50% 30%" }}
                className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 right-14 translate-y-2 text-[14px] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{g.caption}</span>
              <span className="absolute bottom-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100"><Plus className="size-4" /></span>
            </button>
          );
        })}
      </div>

      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={items[open]?.caption} onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-6 backdrop-blur-sm">
          <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-6 top-6 flex size-12 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-ink"><X className="size-5" /></button>
          <button type="button" aria-label="Previous" onClick={() => setOpen((open - 1 + items.length) % items.length)} className="absolute left-6 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-ink md:flex"><ArrowLeft className="size-5" /></button>
          <button type="button" aria-label="Next" onClick={() => setOpen((open + 1) % items.length)} className="absolute right-6 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-ink md:flex"><ArrowRight className="size-5" /></button>
          <figure className="w-full max-w-5xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={items[open]?.src} alt={items[open]?.caption || ""} className="mx-auto max-h-[78vh] w-auto max-w-full rounded-[22px] object-contain" />
            <figcaption className="mt-5 flex justify-between text-[14px] text-white/70">
              <span>{items[open]?.caption}</span>
              <span className="t-figure text-white/40">{open + 1} / {items.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
