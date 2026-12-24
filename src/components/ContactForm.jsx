"use client";
import { useState } from "react";
import { Bus, CalendarHeart, HandHeart, HeartHandshake, MessageCircle, PiggyBank, Sparkles, Users } from "lucide-react";

const TYPES = [
  { id: "visit", label: "Plan my first visit", icon: CalendarHeart },
  { id: "bus", label: "Request a bus pick-up", icon: Bus },
  { id: "prayer", label: "Prayer request", icon: HandHeart },
  { id: "pastoral", label: "Speak to a pastor", icon: HeartHandshake },
  { id: "member", label: "Membership / ministries", icon: Users },
  { id: "occasion", label: "Baptism, dedication or wedding", icon: Sparkles },
  { id: "giving", label: "Giving & Gift Aid", icon: PiggyBank },
  { id: "enquiry", label: "Something else", icon: MessageCircle },
];

const PLACEHOLDER = {
  visit: "Tell us a little about yourself, who's coming with you, and any questions about Sunday.",
  bus: "Anything the driver should know (e.g. a wheelchair, a buggy, a landmark)?",
  prayer: "Tell us what to pray about. Write as much or as little as you like.",
  pastoral: "Briefly, what would you like to talk about? A pastor will contact you privately.",
  member: "Which ministry interests you, or what would you like to know about membership?",
  occasion: "Tell us the occasion, preferred dates and who it's for.",
  giving: "Your question about giving, standing orders or Gift Aid.",
  enquiry: "How can we help?",
};

const empty = { name: "", email: "", phone: "", message: "", visitDate: "", serviceDate: "", pickupAddress: "", postcode: "", passengers: "1", preferredContact: "Email", confidential: false, website: "" };

export default function ContactForm() {
  const [kind, setKind] = useState("visit");
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return setStatus({ type: "error", text: "Please add your name and email so we can reply." });
    if (kind === "bus" && (!form.pickupAddress.trim() || !form.phone.trim())) return setStatus({ type: "error", text: "Please add your pick-up address and a phone number for the driver." });
    if (kind !== "bus" && !form.message.trim()) return setStatus({ type: "error", text: "Please write a short message." });
    setBusy(true); setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, kind }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      const first = form.name.split(" ")[0];
      setStatus({ type: "ok", text: kind === "bus" ? `Thank you, ${first}. Our transport team will call you to confirm your pick-up.` : `Thank you, ${first}. We've received your message and will reply within 24 hours.` });
      setForm(empty);
    } catch (err) {
      setStatus({ type: "error", text: `${err.message}. Please call or WhatsApp the parish office instead.` });
    } finally { setBusy(false); }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div>
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[.14em] text-graphite">How can we help?</p>
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map((t) => (
            <button type="button" key={t.id} onClick={() => { setKind(t.id); setStatus({ type: "", text: "" }); }}
              className={`flex items-center gap-2.5 rounded-[3px] border px-3 py-2.5 text-left text-[13.5px] font-semibold transition ${kind === t.id ? "border-ink bg-ink text-white" : "border-rule bg-white text-ink hover:border-ink/40"}`}>
              <t.icon className={`size-4 shrink-0 ${kind === t.id ? "text-gold-bright" : "text-gold"}`} /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <input type="text" name="website" value={form.website} onChange={set("website")} className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="row2">
        <div className="field"><label htmlFor="cf-name">Your name</label><input id="cf-name" autoComplete="name" value={form.name} onChange={set("name")} required /></div>
        <div className="field"><label htmlFor="cf-email">Email address</label><input id="cf-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} required /></div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="cf-phone">Phone{kind === "bus" ? "" : " (optional)"}</label><input id="cf-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} /></div>
        <div className="field"><label htmlFor="cf-pref">Best way to reach you</label>
          <select id="cf-pref" value={form.preferredContact} onChange={set("preferredContact")}><option>Email</option><option>Phone call</option><option>WhatsApp</option></select></div>
      </div>

      {kind === "visit" && (
        <div className="field"><label htmlFor="cf-visit">Which Sunday are you thinking of?</label><input id="cf-visit" type="date" value={form.visitDate} onChange={set("visitDate")} /></div>
      )}
      {kind === "bus" && (
        <>
          <div className="field"><label htmlFor="cf-addr">Pick-up address</label><input id="cf-addr" autoComplete="street-address" value={form.pickupAddress} onChange={set("pickupAddress")} /></div>
          <div className="row2">
            <div className="field"><label htmlFor="cf-pc">Postcode</label><input id="cf-pc" autoComplete="postal-code" value={form.postcode} onChange={set("postcode")} /></div>
            <div className="field"><label htmlFor="cf-pax">Number of people</label><select id="cf-pax" value={form.passengers} onChange={set("passengers")}>{["1", "2", "3", "4", "5", "6+"].map((n) => <option key={n}>{n}</option>)}</select></div>
          </div>
          <div className="field"><label htmlFor="cf-sd">Which service?</label><input id="cf-sd" type="date" value={form.serviceDate} onChange={set("serviceDate")} /></div>
        </>
      )}

      <div className="field">
        <label htmlFor="cf-msg">{kind === "bus" ? "Notes for the driver (optional)" : "Your message"}</label>
        <textarea id="cf-msg" value={form.message} onChange={set("message")} placeholder={PLACEHOLDER[kind]} />
      </div>
      {kind === "prayer" && (
        <label className="flex items-start gap-3 text-[14.5px] text-graphite">
          <input type="checkbox" checked={form.confidential} onChange={set("confidential")} className="mt-1 size-4 accent-[#3f3f95]" />
          <span>Keep this confidential: share it only with the pastors, not the wider prayer band.</span>
        </label>
      )}
      {status.text ? <p className="fstatus show">{status.text}</p> : null}
      <button className="btn btn-ink btn-lg justify-self-start" type="submit" disabled={busy}>{busy ? "Sending…" : kind === "bus" ? "Request pick-up" : "Send message"}</button>
      <p className="text-[13px] text-graphite-light">Your details are only used to reply to you and are never shared outside the parish.</p>
    </form>
  );
}
