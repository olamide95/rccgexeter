"use client";
import { CalendarPlus } from "lucide-react";

const DAY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
const pad = (n) => String(n).padStart(2, "0");

/** Downloads a weekly repeating .ics event for a service (Europe/London time). */
export default function AddToCalendar({ service, location, className = "" }) {
  if (!service || service.day == null) return null;
  function go() {
    const now = new Date();
    const d = new Date(now);
    d.setDate(now.getDate() + ((service.day - now.getDay() + 7) % 7));
    const ymd = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const start = `${ymd}T${pad(service.hour)}${pad(service.minute || 0)}00`;
    const endMin = service.hour * 60 + (service.minute || 0) + (service.minutes || 90);
    const end = `${ymd}T${pad(Math.floor(endMin / 60) % 24)}${pad(endMin % 60)}00`;
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RCCG Glory of God Exeter//EN", "BEGIN:VEVENT",
      `UID:${service.name.replace(/\W/g, "")}-${ymd}@rccgexeter.org`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;TZID=Europe/London:${start}`, `DTEND;TZID=Europe/London:${end}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${DAY[service.day]}`,
      `SUMMARY:${service.name} — RCCG Glory of God Parish`,
      `LOCATION:${location || ""}`,
      `DESCRIPTION:${(service.description || "").replace(/\n/g, " ")}`,
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url; a.download = `${service.name.replace(/\s+/g, "-").toLowerCase()}.ics`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  return (
    <button type="button" onClick={go}
      className={`inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[12.5px] font-[650] text-white backdrop-blur transition hover:bg-white hover:text-ink ${className}`}>
      <CalendarPlus className="size-4" /> Add to calendar
    </button>
  );
}
