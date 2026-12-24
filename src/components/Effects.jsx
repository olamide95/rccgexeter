"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Quiet global motion: reveal on scroll, count-up figures, back-to-top. Re-runs per route. */
export default function Effects() {
  const pathname = usePathname();
  useEffect(() => {
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const count = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const to = Number(el.dataset.to);
      if (RM) { el.textContent = String(to); return; }
      let t0 = null;
      const step = (ts) => {
        if (!t0) t0 = ts;
        const p = Math.min((ts - t0) / 1600, 1);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    let io = null;
    const targets = document.querySelectorAll("[data-anim]:not(.seen), .count");
    if (!RM && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          if (e.target.classList.contains("count")) count(e.target);
          else e.target.classList.add("seen");
          io.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -60px 0px", threshold: 0.05 });
      targets.forEach((el) => io.observe(el));
    } else {
      targets.forEach((el) => (el.classList.contains("count") ? count(el) : el.classList.add("seen")));
    }

    const totop = document.getElementById("totop");
    const onScroll = () => totop && totop.classList.toggle("show", window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { if (io) io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [pathname]);
  return null;
}
