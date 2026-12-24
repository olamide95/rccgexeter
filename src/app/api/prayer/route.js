import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { addPrayerRequest } from "@/lib/content";
import { KINDS } from "@/lib/messages";

export const dynamic = "force-dynamic";

const clip = (v, n = 300) => String(v ?? "").trim().slice(0, n);

/** Which inbox gets the email for each kind. Each falls back to ENQUIRY_TO_EMAIL, then PRAYER_TO_EMAIL. */
function recipients(entry) {
  const env = process.env;
  const fallback = env.ENQUIRY_TO_EMAIL || env.PRAYER_TO_EMAIL;
  if (entry.kind === "prayer") return entry.confidential ? (env.PASTOR_EMAIL || env.PRAYER_TO_EMAIL) : env.PRAYER_TO_EMAIL;
  if (entry.kind === "bus") return env.BUS_TO_EMAIL || fallback;
  if (entry.kind === "pastoral") return env.PASTOR_EMAIL || fallback;
  return fallback;
}

async function sendEmail(payload) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) console.error("Email failed:", res.status, await res.text().catch(() => ""));
}

async function notify(entry) {
  const from = process.env.SITE_FROM_EMAIL || process.env.PRAYER_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !from) return;
  const kind = KINDS[entry.kind];
  const extra = [
    entry.visitDate && `Planning to visit: ${entry.visitDate}`,
    entry.serviceDate && `Pick-up for: ${entry.serviceDate}`,
    entry.pickupAddress && `Pick-up address: ${entry.pickupAddress}${entry.postcode ? `, ${entry.postcode}` : ""}`,
    entry.passengers && `Passengers: ${entry.passengers}`,
    entry.preferredContact && `Prefers: ${entry.preferredContact}`,
  ].filter(Boolean);
  const to = recipients(entry);
  try {
    if (to) {
      await sendEmail({
        from, to: to.split(",").map((s) => s.trim()), reply_to: entry.email,
        subject: `${kind.label}: ${entry.name}${entry.confidential ? " (confidential)" : ""}`,
        text: [
          `${kind.label} from the website`, "",
          `Name: ${entry.name}`, `Email: ${entry.email}`, `Phone: ${entry.phone || "—"}`,
          entry.topic && `Topic: ${entry.topic}`, ...extra,
          entry.confidential ? "Confidential: share with the pastors only" : null,
          "", entry.message, "",
          "Reply to this email to answer them directly, or manage it in the website admin → Inbox.",
        ].filter((l) => l !== null && l !== undefined && l !== false).join("\n"),
      });
    }
    if (process.env.AUTO_REPLY !== "false") {
      const church = process.env.CHURCH_NAME || "RCCG Glory of God Parish, Exeter";
      const first = entry.name.split(" ")[0];
      const body = {
        prayer: "Thank you for trusting us with your prayer request. Our prayer team will be praying with you, and a member of the team will get back to you within 24 hours.",
        bus: "Thank you for your bus pick-up request. Our transport team will contact you to confirm the time and pick-up point before the service.",
        visit: "We're so glad you're planning to visit! Someone from our welcome team will be in touch with everything you need to know.",
      }[entry.kind] || "Thank you for getting in touch. A member of our team will reply within 24 hours.";
      await sendEmail({
        from, to: [entry.email], reply_to: to ? to.split(",")[0].trim() : undefined,
        subject: `We've received your message · ${church}`,
        text: `Dear ${first},\n\n${body}\n\nIf it's urgent, call our 24/7 prayer line on +44 (0) 758 6652 533.\n\nGod bless you,\n${church}`,
      });
    }
  } catch (err) {
    console.error("Notification failed (the message was still saved):", err);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (String(body.website || "")) return NextResponse.json({ ok: true }); // honeypot

    const kind = KINDS[body.kind] ? body.kind : "prayer";
    const name = clip(body.name, 120);
    const email = clip(body.email, 160);
    const message = String(body.message || "").trim();

    if (!name || !email || (!message && kind !== "bus")) {
      return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: "That email address is not valid" }, { status: 400 });
    }
    if (message.length > 5000) return NextResponse.json({ error: "That message is too long" }, { status: 400 });
    if (kind === "bus" && (!clip(body.pickupAddress) || !clip(body.phone))) {
      return NextResponse.json({ error: "Please add your pick-up address and a phone number" }, { status: 400 });
    }

    const entry = {
      id: crypto.randomUUID(),
      kind, name, email,
      phone: clip(body.phone, 40),
      subject: KINDS[kind].label,
      topic: clip(body.topic, 80),
      message: message.slice(0, 5000),
      confidential: kind === "prayer" ? Boolean(body.confidential) : false,
      visitDate: clip(body.visitDate, 40),
      serviceDate: clip(body.serviceDate, 40),
      pickupAddress: clip(body.pickupAddress, 200),
      postcode: clip(body.postcode, 12),
      passengers: clip(body.passengers, 4),
      preferredContact: clip(body.preferredContact, 20),
      status: "new",
      notes: "",
      createdAt: new Date().toISOString(),
    };
    for (const k of Object.keys(entry)) if (entry[k] === "") delete entry[k];
    entry.notes = "";

    await addPrayerRequest(entry);
    await notify(entry);
    return NextResponse.json({ ok: true, id: entry.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not send your message" }, { status: 500 });
  }
}
