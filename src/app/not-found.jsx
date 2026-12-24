import { ArrowLink, Label } from "@/components/kit";

export default function NotFound() {
  return (
    <section className="bg-ink py-32 text-white md:py-44">
      <div className="container-grid">
        <Label tone="bright">Page not found</Label>
        <h1 className="t-display mt-6 max-w-[14ch] text-[clamp(44px,7vw,96px)]">That page has <em className="text-gold-bright">moved on.</em></h1>
        <p className="t-lede mt-8 max-w-[44ch] text-white/65">The link you followed no longer exists — but Sunday is still 10:00am.</p>
        <div className="mt-10"><ArrowLink href="/">Back to the home page</ArrowLink></div>
      </div>
    </section>
  );
}
