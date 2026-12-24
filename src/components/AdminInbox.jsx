"use client";
import { useMemo, useState } from "react";
import { Download, Mail, MessageCircle, Phone, Search, Trash2, Lock, StickyNote } from "lucide-react";
import { KINDS, STATUS_LABEL, kindOf } from "@/lib/messages";

const TONE = {
  new: "bg-[#fdecc8] text-[#7a5200]", in_progress: "bg-gold-pale text-gold", praying: "bg-gold-pale text-gold",
  replied: "bg-[#e3f1ea] text-ok", answered: "bg-[#e3f1ea] text-ok", confirmed: "bg-[#e3f1ea] text-ok", done: "bg-[#e3f1ea] text-ok",
  archived: "bg-limestone-dim text-graphite",
};
const isOpen = (s) => !["replied", "answered", "done", "archived"].includes(s);

export default function AdminInbox({ items, onPatch, onDelete }) {
  const [kind, setKind] = useState("all");
  const [view, setView] = useState("open");
  const [q, setQ] = useState("");

  const all = useMemo(() => items.map((m) => ({ ...m, kind: kindOf(m) })), [items]);
  const list = all.filter((m) =>
    (kind === "all" || m.kind === kind) &&
    (view === "all" || (view === "open" ? isOpen(m.status) : view === "done" ? !isOpen(m.status) && m.status !== "archived" : m.status === view)) &&
    (!q || `${m.name} ${m.email} ${m.phone} ${m.message} ${m.postcode}`.toLowerCase().includes(q.toLowerCase())));

  const count = (k) => all.filter((m) => (k === "all" || m.kind === k) && m.status === "new").length;
  const kindsPresent = Object.keys(KINDS).filter((k) => all.some((m) => m.kind === k) || ["prayer", "visit", "bus"].includes(k));

  function exportCsv() {
    const cols = ["createdAt", "kind", "status", "name", "email", "phone", "topic", "visitDate", "serviceDate", "pickupAddress", "postcode", "passengers", "message", "notes", "assignedTo"];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.join(","), ...list.map((m) => cols.map((c) => esc(m[c])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `inbox-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        <Pill on={kind === "all"} onClick={() => setKind("all")} badge={count("all")}>All</Pill>
        {kindsPresent.map((k) => <Pill key={k} on={kind === k} onClick={() => setKind(k)} badge={count(k)}>{KINDS[k].short}</Pill>)}
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[16rem] flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-graphite-light" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, message, postcode"
            className="w-full rounded-[4px] border border-rule bg-white py-2.5 pl-9 pr-3 text-[14px] focus:border-gold focus:outline-none" />
        </div>
        <select value={view} onChange={(e) => setView(e.target.value)} className="rounded-[4px] border border-rule bg-white px-3 py-2.5 text-[14px]">
          <option value="open">Needs attention</option><option value="new">New only</option><option value="done">Handled</option><option value="archived">Archived</option><option value="all">Everything</option>
        </select>
        <button type="button" onClick={exportCsv} className="inline-flex items-center gap-2 rounded-[4px] border border-rule bg-white px-3.5 py-2.5 text-[13px] font-semibold text-ink hover:border-ink"><Download className="size-4" /> Export</button>
      </div>

      {!list.length && <p className="rounded-[6px] border border-dashed border-rule bg-white px-5 py-10 text-center text-[14px] text-graphite">Nothing here. New messages from the website appear the moment they're sent.</p>}
      <div className="space-y-3">{list.map((m) => <Card key={m.id} m={m} onPatch={onPatch} onDelete={onDelete} />)}</div>
    </div>
  );
}

function Card({ m, onPatch, onDelete }) {
  const [notes, setNotes] = useState(m.notes || "");
  const [showNotes, setShowNotes] = useState(Boolean(m.notes));
  const k = KINDS[m.kind];
  const first = m.name.split(" ")[0];
  const tel = String(m.phone || "").replace(/[^\d+]/g, "");
  const wa = tel.replace(/^\+/, "").replace(/^0/, "44");
  const mailto = `mailto:${m.email}?subject=${encodeURIComponent(`Re: your ${k.label.toLowerCase()}`)}&body=${encodeURIComponent(`Dear ${first},\n\n\n\nGod bless you,\nRCCG Glory of God Parish, Exeter`)}`;
  const details = [
    m.topic && ["Topic", m.topic], m.visitDate && ["Visiting", fmt(m.visitDate)], m.serviceDate && ["Service", fmt(m.serviceDate)],
    m.pickupAddress && ["Pick-up", `${m.pickupAddress}${m.postcode ? `, ${m.postcode}` : ""}`], m.passengers && ["People", m.passengers],
    m.preferredContact && ["Prefers", m.preferredContact],
  ].filter(Boolean);

  return (
    <article className={`rounded-[6px] border bg-white p-5 ${m.status === "new" ? "border-l-4 border-l-gold-bright border-y-rule border-r-rule" : "border-rule"}`}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11.5px] font-semibold text-white">{k.short}</span>
            {m.confidential && <span className="inline-flex items-center gap-1 rounded-full bg-[#f6e3e0] px-2.5 py-0.5 text-[11.5px] font-semibold text-risk"><Lock className="size-3" /> Pastors only</span>}
            <span className="text-[12.5px] text-graphite-light">{new Date(m.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
          </div>
          <h3 className="mt-2 font-display text-[22px] leading-tight text-ink">{m.name}</h3>
          <p className="mt-0.5 text-[13.5px] text-graphite">{m.email}{m.phone ? ` · ${m.phone}` : ""}</p>
        </div>
        <select value={m.status} onChange={(e) => onPatch(m.id, { status: e.target.value })}
          className={`rounded-full border-0 px-3 py-1.5 text-[12.5px] font-semibold ${TONE[m.status] || TONE.new}`}>
          {[...new Set([...k.statuses, m.status])].map((s) => <option key={s} value={s}>{STATUS_LABEL[s] || s}</option>)}
        </select>
      </header>

      {details.length > 0 && (
        <dl className="mt-4 grid gap-x-6 gap-y-1.5 rounded-[4px] bg-limestone px-4 py-3 text-[13.5px] sm:grid-cols-2">
          {details.map(([a, b]) => <div key={a}><dt className="inline text-graphite">{a}: </dt><dd className="inline font-semibold text-ink">{b}</dd></div>)}
        </dl>
      )}
      {m.message && <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-ink/90">{m.message}</p>}

      {showNotes && (
        <div className="mt-4">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Internal note: only admins see this (e.g. ‘Bro. James to call Saturday’)"
            className="w-full rounded-[4px] border border-rule bg-[#fffbea] px-3 py-2 text-[14px] focus:border-gold focus:outline-none" />
          {notes !== (m.notes || "") && <button type="button" onClick={() => onPatch(m.id, { notes })} className="mt-1.5 rounded-[4px] bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white">Save note</button>}
        </div>
      )}
      {m.updatedBy && <p className="mt-3 text-[12px] text-graphite-light">Last updated by {m.updatedBy}{m.updatedAt ? `, ${new Date(m.updatedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}` : ""}</p>}

      <footer className="mt-4 flex flex-wrap gap-2 border-t border-rule pt-4">
        <Action href={mailto} onClick={() => m.status === "new" && onPatch(m.id, { status: k.statuses[1] })}><Mail className="size-4" /> Reply by email</Action>
        {tel && <Action href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hello ${first}, this is RCCG Glory of God Parish, Exeter.`)}`} target="_blank"><MessageCircle className="size-4" /> WhatsApp</Action>}
        {tel && <Action href={`tel:${tel}`}><Phone className="size-4" /> Call</Action>}
        <button type="button" onClick={() => setShowNotes(!showNotes)} className="inline-flex items-center gap-1.5 rounded-[4px] border border-rule px-3 py-2 text-[13px] font-semibold text-ink hover:border-ink"><StickyNote className="size-4" /> Note</button>
        {m.status !== "archived" && <button type="button" onClick={() => onPatch(m.id, { status: "archived" })} className="rounded-[4px] border border-rule px-3 py-2 text-[13px] font-semibold text-graphite hover:border-ink hover:text-ink">Archive</button>}
        <button type="button" onClick={() => onDelete(m.id)} className="ml-auto inline-flex items-center gap-1.5 rounded-[4px] px-3 py-2 text-[13px] font-semibold text-graphite hover:text-risk"><Trash2 className="size-4" /> Delete</button>
      </footer>
    </article>
  );
}

const fmt = (d) => { const x = new Date(d); return isNaN(x) ? d : x.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); };
function Pill({ on, onClick, badge, children }) {
  return <button type="button" onClick={onClick} className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold ${on ? "border-ink bg-ink text-white" : "border-rule bg-white text-ink hover:border-ink/40"}`}>
    {children}{badge > 0 && <span className={`rounded-full px-1.5 text-[11px] ${on ? "bg-gold-bright text-ink" : "bg-gold-bright/90 text-ink"}`}>{badge}</span>}</button>;
}
function Action({ children, ...p }) {
  return <a {...p} className="inline-flex items-center gap-1.5 rounded-[4px] bg-ink px-3 py-2 text-[13px] font-semibold text-white hover:bg-moss">{children}</a>;
}
