"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Media from "./Media";

/** One testimony at a time, set large, as Samprec does with client quotes. */
export default function Testimonies({ items = [] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((c) => (c + 1) % items.length), 8000);
    return () => clearInterval(t);
  }, [items.length]);
  if (!items.length) return null;
  const t = items[i];
  return (
    <div className="grid gap-12 md:grid-cols-12 md:items-end">
      <div className="md:col-span-9">
        <span aria-hidden className="t-display block text-[120px] leading-[0.6] text-gold-bright">&ldquo;</span>
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}>
            <blockquote className="t-title mt-4 text-[clamp(26px,3vw,44px)] leading-[1.22] text-white">{t.quote}</blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <Media src={t.image} className="size-14 shrink-0 rounded-full" />
              <span className="text-[15px] font-[600] text-white">{t.name}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-4 md:col-span-3 md:justify-end">
        <span className="t-figure text-[13px] text-white/50">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button type="button" aria-label="Previous testimony" onClick={() => setI((i - 1 + items.length) % items.length)}
          className="flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-ink"><ArrowLeft className="size-4" /></button>
        <button type="button" aria-label="Next testimony" onClick={() => setI((i + 1) % items.length)}
          className="flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-ink"><ArrowRight className="size-4" /></button>
      </div>
    </div>
  );
}
