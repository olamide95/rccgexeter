"use client";
import { useState } from "react";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { ArrowDown, ArrowUp, ChevronDown, Copy, ImageIcon, Plus, Trash2, Upload, X } from "lucide-react";
import { clientStorage, clientConfigured } from "@/lib/firebase-client";

/* ------------------------------------------------------------------ */
/* Labels & hints                                                     */
/* ------------------------------------------------------------------ */

const LABELS = {
  q: "Question / title", a: "Answer", t: "Title", b: "Text", r: "Scripture reference",
  lede: "Intro paragraph", kicker: "Small heading above", ctaLabel: "Button text", ctaHref: "Button link",
  heroVideo: "Home hero video", heroPoster: "Hero video poster (shown while loading)", heroImage: "Home hero image (if no video)",
  heroMuted: "Play hero video muted", liveEmbed: "Live stream embed link (YouTube/Facebook)",
  prayerLineTel: "Prayer line (for tap-to-call)", officeTel: "Office phone (for tap-to-call)", landlineTel: "Landline (for tap-to-call)",
  busPickupTel: "Bus pick-up (for tap-to-call)", mapsUrl: "Google Maps link", zoomId: "Zoom meeting ID", zoomUrl: "Zoom link",
  videoUrl: "YouTube link", day: "Day", dayName: "Day name", minutes: "Length (minutes)", meridiem: "AM / PM",
  sortCode: "Sort code", accountNumber: "Account number", iban: "IBAN", slug: "Web address (slug)",
  welcomeBody: "Welcome paragraphs", storyBody: "Story paragraphs", origin: "History paragraphs",
  parishPastors: "Parish pastors", generalOverseer: "General Overseer", weeklyRhythm: "Weekly programme",
  startHere: "\u201cStart here\u201d cards", nextSteps: "Next steps", faith: "Statement of faith", mandate: "Vision, mission & mandate",
  prayerCard: "Prayer line card", marquee: "Scrolling words", socials: "Social media links", giving: "Bank details for giving",
  stats: "Numbers strip", services: "Service times", confessionRef: "Confession reference",
};
const LONG = /^(body|lede|text|description|excerpt|quote|a|b|note|prayer|confession|message|rccg|welcomeHeading)$/;
const MEDIA_KEY = /(image|src|poster|thumb|photo|avatar|video|welcome|band\d|hero$|story|^about2$|pastor)/i;

export const TEMPLATES = {
  team: { name: "", role: "", body: "", image: "" },
  testimonies: { quote: "", name: "", image: "" },
  gallery: { id: "", src: "", caption: "" },
};

const human = (k) => LABELS[k] ?? String(k).replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).replace(/\d+/, (n) => ` ${n}`);
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
const titleOf = (o, i) => (o && typeof o === "object" ? (o.title || o.name || o.q || o.t || o.label || o.caption || o.dayName || o.slug || o.id) : String(o ?? "").slice(0, 60)) || `Item ${i + 1}`;
const thumbOf = (o) => (o && typeof o === "object" ? o.image || o.src : null);
const isVideo = (v) => /\.(mp4|webm|mov)(\?|$)/i.test(v) || /\/video\//.test(v);

function blank(v) {
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  return "";
}

/* ------------------------------------------------------------------ */
/* Public component                                                   */
/* ------------------------------------------------------------------ */

export default function FormEditor({ collection, value, onChange }) {
  if (Array.isArray(value)) {
    return <ArrayField k={collection} value={value} onChange={onChange} template={TEMPLATES[collection]} collection={collection} top />;
  }
  if (value && typeof value === "object") {
    // top level: each key becomes a collapsible section, simple fields first
    const entries = Object.entries(value);
    const simple = entries.filter(([, v]) => v === null || typeof v !== "object");
    const complex = entries.filter(([, v]) => v !== null && typeof v === "object");
    return (
      <div className="space-y-4">
        {simple.length > 0 && (
          <Section title={collection === "media" ? "Photos & video" : "General"} defaultOpen>
            <div className="grid gap-5 md:grid-cols-2">
              {simple.map(([k, v]) => (
                <Field key={k} k={k} value={v} collection={collection} onChange={(nv) => onChange({ ...value, [k]: nv })} />
              ))}
            </div>
          </Section>
        )}
        {complex.map(([k, v]) => (
          <Section key={k} title={human(k)} count={Array.isArray(v) ? v.length : null}>
            <Field k={k} value={v} collection={collection} bare onChange={(nv) => onChange({ ...value, [k]: nv })} />
          </Section>
        ))}
      </div>
    );
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                    */
/* ------------------------------------------------------------------ */

function Section({ title, count, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-[6px] border border-rule bg-white">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-5 py-4 text-left">
        <span className="font-display text-[20px] text-ink">{title}{count != null && <span className="ml-2 text-[13px] text-graphite-light">({count})</span>}</span>
        <ChevronDown className={`size-5 text-graphite transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="border-t border-rule px-5 py-5">{children}</div>}
    </div>
  );
}

function Field({ k, value, onChange, collection, bare }) {
  if (Array.isArray(value)) return <ArrayField k={k} value={value} onChange={onChange} collection={collection} />;
  if (value && typeof value === "object") return <ObjectField value={value} onChange={onChange} collection={collection} bare={bare} />;
  if (typeof value === "boolean") return <Toggle label={human(k)} value={value} onChange={onChange} />;
  if (typeof value === "number") return <Text label={human(k)} type="number" value={value} onChange={(v) => onChange(v === "" ? 0 : Number(v))} />;
  const media = (collection === "media" && k !== "liveEmbed") || (MEDIA_KEY.test(k) && !/Tel$|Url$|Href$/.test(k) && k !== "videoUrl");
  if (media) return <MediaField label={human(k)} value={value ?? ""} onChange={onChange} />;
  const long = LONG.test(k) || String(value ?? "").length > 90;
  const star = /heading|title|^q$|^t$/i.test(k) && String(value).includes("*");
  return <Text label={human(k)} value={value ?? ""} onChange={onChange} long={long} big={k === "body" && String(value).length > 400} wide={long}
    hint={star ? "Wrap words in *asterisks* to show them in gold italic." : null} />;
}

function ObjectField({ value, onChange, collection, bare }) {
  const entries = Object.entries(value);
  return (
    <div className={`grid gap-5 md:grid-cols-2 ${bare ? "" : ""}`}>
      {entries.map(([k, v]) => {
        const full = Array.isArray(v) || (v && typeof v === "object") || LONG.test(k) || String(v ?? "").length > 90 || (MEDIA_KEY.test(k) && typeof v === "string");
        return (
          <div key={k} className={full ? "md:col-span-2" : ""}>
            {(Array.isArray(v) || (v && typeof v === "object")) && <p className="mb-2 text-[12px] font-semibold uppercase tracking-[.14em] text-gold">{human(k)}</p>}
            <Field k={k} value={v} collection={collection} onChange={(nv) => {
              const next = { ...value, [k]: nv };
              // keep slug in step with the title while it was auto-generated
              if (k === "title" && "slug" in value && (value.slug === "" || value.slug === slugify(value.title))) next.slug = slugify(nv);
              onChange(next);
            }} />
          </div>
        );
      })}
    </div>
  );
}

function ArrayField({ k, value, onChange, template, collection, top }) {
  const [open, setOpen] = useState(null);
  const objects = value.length ? typeof value[0] === "object" && value[0] !== null : Boolean(template);
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= value.length) return; const n = [...value]; [n[i], n[j]] = [n[j], n[i]]; onChange(n); setOpen(open === i ? j : open); };
  const remove = (i) => { if (confirm(`Remove "${titleOf(value[i], i)}"?`)) { onChange(value.filter((_, x) => x !== i)); setOpen(null); } };
  const add = () => {
    let item = objects ? blank(value[0] ?? template ?? {}) : "";
    if (objects && "id" in item) item.id = `${String(k).slice(0, 3)}-${Date.now().toString(36)}`;
    onChange(top ? [item, ...value] : [...value, item]);
    setOpen(top ? 0 : value.length);
  };
  const duplicate = (i) => { const c = structuredClone(value[i]); if (c && typeof c === "object" && "id" in c) c.id = `${c.id}-copy`; if (c && "slug" in c) c.slug = `${c.slug}-copy`; const n = [...value]; n.splice(i + 1, 0, c); onChange(n); };

  if (!objects) {
    return (
      <div className="space-y-3">
        {value.map((v, i) => (
          <div key={i} className="flex gap-2">
            <textarea value={v} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} rows={String(v).length > 120 ? 4 : 2}
              className="w-full rounded-[4px] border border-rule bg-white px-3 py-2 text-[15px] leading-relaxed focus:border-gold focus:outline-none" />
            <div className="flex flex-col gap-1">
              <IconBtn onClick={() => move(i, -1)} label="Move up"><ArrowUp className="size-4" /></IconBtn>
              <IconBtn onClick={() => move(i, 1)} label="Move down"><ArrowDown className="size-4" /></IconBtn>
              <IconBtn onClick={() => onChange(value.filter((_, x) => x !== i))} label="Remove" danger><Trash2 className="size-4" /></IconBtn>
            </div>
          </div>
        ))}
        <AddBtn onClick={add}>Add line</AddBtn>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {top && <AddBtn onClick={add}>Add new</AddBtn>}
      {!value.length && <p className="rounded-[4px] border border-dashed border-rule px-4 py-6 text-center text-[14px] text-graphite">Nothing here yet. Click “Add new” to create the first one.</p>}
      {value.map((item, i) => {
        const thumb = thumbOf(item);
        const isOpen = open === i;
        return (
          <div key={i} className={`rounded-[6px] border bg-white transition ${isOpen ? "border-gold shadow-[0_8px_30px_-12px_rgba(18,23,53,.25)]" : "border-rule"}`}>
            <div className="flex items-center gap-3 px-3 py-2.5">
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-[4px] bg-limestone-dim">
                  {thumb ? (isVideo(thumb) ? <video src={thumb} className="size-full object-cover" muted /> : <img src={thumb} alt="" className="size-full object-cover" />)
                    : <span className="flex size-full items-center justify-center text-[13px] font-semibold text-graphite-light">{i + 1}</span>}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold text-ink">{String(titleOf(item, i)).replace(/\*/g, "")}</span>
                  {(item.date || item.role || item.time || item.tag) && <span className="block truncate text-[12.5px] text-graphite">{[item.date, item.role, item.time, item.tag].filter(Boolean).join(" · ")}</span>}
                </span>
              </button>
              <IconBtn onClick={() => move(i, -1)} label="Move up"><ArrowUp className="size-4" /></IconBtn>
              <IconBtn onClick={() => move(i, 1)} label="Move down"><ArrowDown className="size-4" /></IconBtn>
              <IconBtn onClick={() => duplicate(i)} label="Duplicate"><Copy className="size-4" /></IconBtn>
              <IconBtn onClick={() => remove(i)} label="Delete" danger><Trash2 className="size-4" /></IconBtn>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="rounded-[4px] border border-rule px-3 py-1.5 text-[13px] font-semibold text-ink hover:bg-limestone">{isOpen ? "Close" : "Edit"}</button>
            </div>
            {isOpen && <div className="border-t border-rule p-5"><ObjectField value={item} collection={collection} onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))} /></div>}
          </div>
        );
      })}
      {!top && <AddBtn onClick={add}>Add item</AddBtn>}
    </div>
  );
}

function Text({ label, value, onChange, long, big, type = "text", hint, wide }) {
  const cls = "w-full rounded-[4px] border border-rule bg-white px-3 py-2.5 text-[15px] text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/15";
  return (
    <label className={`block ${wide ? "md:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-[13px] font-semibold text-ink">{label}</span>
      {long ? <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={big ? 14 : 4} className={`${cls} leading-relaxed`} />
        : <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />}
      {hint && <span className="mt-1 block text-[12px] text-graphite-light">{hint}</span>}
    </label>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-[4px] border border-rule bg-white px-4 py-3">
      <span className="text-[14px] font-semibold text-ink">{label}</span>
      <button type="button" onClick={() => onChange(!value)} className={`relative h-6 w-11 rounded-full transition ${value ? "bg-gold" : "bg-rule"}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${value ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </label>
  );
}

function MediaField({ label, value, onChange }) {
  const [progress, setProgress] = useState(null);
  const [err, setErr] = useState("");
  async function upload(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErr("");
    if (!clientConfigured()) { setErr("Uploads need Firebase. For now, put the file in public/media and type its path."); return; }
    const folder = file.type.startsWith("video/") ? "video" : "images";
    const safe = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
    const task = uploadBytesResumable(ref(clientStorage(), `media/${folder}/${Date.now()}-${safe}`), file, { contentType: file.type });
    setProgress(0);
    task.on("state_changed",
      (s) => setProgress(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
      (x) => { setProgress(null); setErr(x.code === "storage/unauthorized" ? "Upload refused. Check you're signed in and storage rules are deployed." : x.message); },
      async () => { onChange(await getDownloadURL(task.snapshot.ref)); setProgress(null); });
  }
  return (
    <div className="md:col-span-2">
      <span className="mb-1.5 block text-[13px] font-semibold text-ink">{label}</span>
      <div className="flex flex-wrap items-start gap-4 rounded-[4px] border border-rule bg-white p-3">
        <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-[3px] bg-limestone-dim">
          {value ? (isVideo(value) ? <video src={value} className="size-full object-cover" muted /> : <img src={value} alt="" className="size-full object-cover" />)
            : <span className="flex size-full items-center justify-center text-graphite-light"><ImageIcon className="size-6" /></span>}
          {progress !== null && <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/60"><div className="h-full bg-gold" style={{ width: `${progress}%` }} /></div>}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-ink px-3.5 py-2 text-[13px] font-semibold text-white hover:bg-moss">
              <Upload className="size-4" /> {progress !== null ? `Uploading ${progress}%` : value ? "Replace" : "Upload"}
              <input type="file" accept="image/*,video/*" className="hidden" onChange={upload} />
            </label>
            {value && <button type="button" onClick={() => onChange("")} className="inline-flex items-center gap-1.5 rounded-[4px] border border-rule px-3 py-2 text-[13px] font-semibold text-graphite hover:text-risk"><X className="size-4" /> Remove</button>}
          </div>
          <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="…or paste an image link"
            className="w-full rounded-[4px] border border-rule px-3 py-1.5 font-mono text-[12px] text-graphite focus:border-gold focus:outline-none" />
          {err && <p className="text-[12.5px] text-risk">{err}</p>}
        </div>
      </div>
    </div>
  );
}

function IconBtn({ onClick, label, danger, children }) {
  return <button type="button" title={label} aria-label={label} onClick={onClick}
    className={`flex size-8 shrink-0 items-center justify-center rounded-[4px] border border-rule text-graphite transition ${danger ? "hover:border-risk hover:text-risk" : "hover:border-ink hover:text-ink"}`}>{children}</button>;
}
function AddBtn({ onClick, children }) {
  return <button type="button" onClick={onClick} className="inline-flex items-center gap-2 rounded-[4px] border border-dashed border-gold/60 px-4 py-2.5 text-[14px] font-semibold text-gold hover:bg-gold-pale"><Plus className="size-4" /> {children}</button>;
}
