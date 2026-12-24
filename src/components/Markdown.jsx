/** Tiny renderer for article bodies: paragraphs, ## / ### headings, **bold**, - lists. */
function inline(t, k) {
  return t.split(/(\*\*[^*]+\*\*)/g).map((s, i) =>
    s.startsWith("**") ? <strong key={`${k}-${i}`} className="font-[650] text-ink">{s.slice(2, -2)}</strong> : s
  );
}
export default function Markdown({ source = "", className = "" }) {
  const blocks = String(source).split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className={className}>
      {blocks.map((b, i) => {
        if (b.startsWith("### ")) return <h3 key={i} className="t-title mt-12 text-[26px] text-ink">{b.slice(4)}</h3>;
        if (b.startsWith("## ")) return <h2 key={i} className="t-title mt-14 text-[32px] text-ink">{b.slice(3)}</h2>;
        if (/^[-•] /m.test(b)) return <ul key={i} className="mt-6 list-disc space-y-2 pl-6 text-[18px] leading-[1.72] text-graphite">{b.split("\n").map((l, j) => <li key={j}>{inline(l.replace(/^[-•] /, ""), j)}</li>)}</ul>;
        return <p key={i} className="mt-6 text-[18px] leading-[1.75] text-graphite">{inline(b, i)}</p>;
      })}
    </div>
  );
}
