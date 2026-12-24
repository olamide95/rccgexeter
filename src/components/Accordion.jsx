"use client";
import { useState } from "react";
import { Plus } from "lucide-react";

/** Numbered question list with hairlines, one open at a time. */
export default function Accordion({ items = [], dark = false }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`border-t ${dark ? "border-white/12" : "border-rule"}`} data-anim="">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={i} className={`border-b ${dark ? "border-white/12" : "border-rule"}`}>
            <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on}
              className="group flex w-full items-start gap-6 py-6 text-left">
              <span className={`t-figure pt-1 text-[12px] ${dark ? "text-gold-bright" : "text-gold"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`t-title flex-1 text-[clamp(20px,2vw,26px)] ${dark ? "text-white" : "text-ink"}`}>{it.q}</span>
              <Plus className={`mt-1.5 size-5 shrink-0 transition-transform duration-300 ${on ? "rotate-45" : ""} ${dark ? "text-white/60" : "text-graphite"}`} />
            </button>
            <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
              <div className="overflow-hidden">
                <p className={`max-w-[62ch] pb-7 pl-[42px] text-[16px] leading-relaxed ${dark ? "text-white/65" : "text-graphite"}`}>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
