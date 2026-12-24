"use client";

export function BackToTop() {
  return (
    <button id="totop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 flex size-12 translate-y-4 items-center justify-center rounded-full bg-ink text-white opacity-0 shadow-lg ring-1 ring-white/15 transition-all duration-500 hover:bg-gold-deep [&.show]:translate-y-0 [&.show]:opacity-100">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}
