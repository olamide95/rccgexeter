"use client";
import { useEffect, useState, useCallback } from "react";
import FormEditor from "./FormEditor";
import AdminInbox from "./AdminInbox";

const TABS = [
  ["prayer", "Inbox"], ["site", "Site Settings"], ["media", "Photos & Video"],
  ["pages", "Page Copy"], ["ministries", "Ministries"], ["events", "Events"],
  ["sermons", "Sermons"], ["gallery", "Gallery"], ["team", "Team"],
  ["testimonies", "Testimonies"], ["blog", "Blog"]
];

const HELP = {
  site: "Church name, address, phone numbers, service times, social links and giving details.",
  media: "The main photos and video used across the site. Click Upload to replace one.",
  pages: "The headings and text on each page. Open a section to edit it.",
  ministries: "Each ministry card on the Ministries page. Click Edit to change one, or Add new.",
  events: "Upcoming events and the weekly programme.",
  sermons: "Sermon videos. Paste the YouTube link and a thumbnail image.",
  gallery: "Photos in the gallery. Upload a photo and add a caption.",
  team: "Parish team members shown on the Leadership page. Leave empty to hide that section.",
  testimonies: "Testimonies shown on the home page. Leave empty to hide that section.",
  blog: "Articles on the Writing page. The web address is filled in from the title.",
};

export default function AdminDashboard({ email, local }) {
  const [tab, setTab] = useState("prayer");
  const [data, setData] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [raw, setRaw] = useState(false);
  const [text, setText] = useState("");
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async (name) => {
    setStatus("");
    if (name === "prayer") {
      const res = await fetch("/api/admin/prayer");
      const data = await res.json();
      setRequests(data.requests || []);
      return;
    }
    setData(null);
    const res = await fetch(`/api/admin/content?name=${name}`);
    const json = await res.json();
    setData(json.data ?? []);
    setText(JSON.stringify(json.data, null, 2));
    setDirty(false);
  }, []);

  function change(next) { setData(next); setText(JSON.stringify(next, null, 2)); setDirty(true); setStatus(""); }
  function switchTab(key) {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) return;
    setDirty(false); setRaw(false); setTab(key);
  }
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => { load(tab); }, [tab, load]);

  async function save() {
    let parsed = data;
    if (raw) {
      try { parsed = JSON.parse(text); }
      catch (err) { setStatus(`Not valid JSON: ${err.message}`); return; }
    }
    setBusy(true);
    const res = await fetch("/api/admin/content", {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: tab, data: parsed })
    });
    const reply = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.ok) { setDirty(false); setData(parsed); }
    setStatus(res.ok ? "Saved ✓  The website is updated." : (reply.error || "Could not save."));
  }

  async function patch(id, fields) {
    setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, ...fields } : r)));
    const res = await fetch("/api/admin/prayer", {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...fields })
    });
    const data = await res.json();
    setRequests(data.requests || []);
  }

  async function remove(id) {
    if (!confirm("Delete this message permanently? Archiving keeps a record instead.")) return;
    const res = await fetch("/api/admin/prayer", {
      method: "DELETE", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    const data = await res.json();
    setRequests(data.requests || []);
  }

  async function logout() {
    await fetch("/api/auth/session", { method: "DELETE" });
    window.location.href = "/";
  }

  const newCount = requests.filter((r) => r.status === "new").length;

  const [applying, setApplying] = useState("");
  async function applyUpdate() {
    if (!confirm("Apply the latest website update? This puts the new photos in place and sets Wednesday Bible study to 6:30pm. Your own text and uploaded photos are kept.")) return;
    setApplying("Applying…");
    try {
      const res = await fetch("/api/admin/apply-update", { method: "POST" });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error || "Could not apply the update");
      setApplying(out.changed.length ? `Done — updated ${out.changed.join(", ")}.` : "Already up to date.");
      if (tab !== "prayer") switchTab(tab);
    } catch (err) {
      setApplying(err.message);
    }
  }

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "baseline" }}>
        <div>
          <p className="pill">Parish admin</p>
          <h1 className="h-sec" style={{ fontSize: "var(--t-xl)" }}>Manage The Website</h1>
          <p className="note" style={{ marginTop: ".5rem" }}>
            Signed in as {email}{local ? " — local preview mode" : ""}
          </p>
        </div>
        <div style={{ display: "flex", gap: ".6rem", alignItems: "center", flexWrap: "wrap" }}>
          {applying ? <span className="note">{applying}</span> : null}
          <button className="btn btn-gold btn-sm" onClick={applyUpdate} title="Puts the new photos in place and sets Wednesday Bible study to 6:30pm">Apply latest update</button>
          {!local && <button className="btn btn-glass" onClick={logout}>Sign Out</button>}
        </div>
      </div>

      <div className="tabs">
        {TABS.map(([key, label]) => (
          <button key={key} className={tab === key ? "on" : ""} onClick={() => switchTab(key)}>
            {label}{key === "prayer" && newCount ? ` (${newCount})` : ""}
          </button>
        ))}
      </div>

      {tab === "prayer" ? (
        <AdminInbox items={requests} onPatch={patch} onDelete={remove} />
      ) : (
        <div>
          <p className="note" style={{ marginBottom: "1rem" }}>{HELP[tab]}</p>
          {data === null ? <p className="note">Loading…</p> : raw ? (
            <div className="field">
              <textarea className="json" value={text} onChange={(e) => { setText(e.target.value); setDirty(true); }} spellCheck={false} />
            </div>
          ) : (
            <FormEditor collection={tab} value={data} onChange={change} />
          )}
          <div style={{ position: "sticky", bottom: 0, zIndex: 20, marginTop: "1.5rem", background: "rgba(246,245,241,.94)", backdropFilter: "blur(8px)", borderTop: "1px solid var(--color-rule)", padding: "14px 0" }}>
            <div className="toolbar" style={{ marginTop: 0 }}>
              <button className="btn btn-gold" onClick={save} disabled={busy || !dirty}>{busy ? "Saving…" : dirty ? "Save changes" : "All changes saved"}</button>
              <button className="btn btn-glass" onClick={() => load(tab)} disabled={!dirty}>Discard</button>
              {dirty && !status ? <span className="note" style={{ color: "#a3372b" }}>Unsaved changes</span> : null}
              {status ? <span className="note">{status}</span> : null}
              <button type="button" onClick={() => { if (raw) { try { setData(JSON.parse(text)); } catch { setStatus("Fix the JSON before switching back."); return; } } setRaw(!raw); }}
                style={{ marginLeft: "auto", fontSize: 12, color: "var(--color-graphite-light)", textDecoration: "underline" }}>{raw ? "Back to the form" : "Advanced (raw data)"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
