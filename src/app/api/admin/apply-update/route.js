import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { readCollection, writeCollection, readLocal, COLLECTIONS } from "@/lib/content";

export const dynamic = "force-dynamic";

const isImg = (v) => typeof v === "string" && v.startsWith("/media/images/");

/** Copy every built-in photo path onto the saved content, leaving all text the parish wrote alone. */
function mergeImages(saved, local) {
  if (Array.isArray(saved) && Array.isArray(local)) return saved.map((v, i) => (i < local.length ? mergeImages(v, local[i]) : v));
  if (saved && local && typeof saved === "object" && typeof local === "object") {
    const out = { ...saved };
    for (const k of Object.keys(local)) {
      if (isImg(local[k]) && (out[k] === undefined || isImg(out[k]) || out[k] === "")) out[k] = local[k];
      else if (out[k] && typeof out[k] === "object") out[k] = mergeImages(out[k], local[k]);
    }
    return out;
  }
  return saved;
}

/** POST: apply the December 2026 update (new photos, Wednesday 6:30pm, full gallery) to the live content. */
export async function POST() {
  try {
    await requireAdmin();
    const changed = [];
    for (const name of COLLECTIONS) {
      const local = readLocal(name);
      const saved = await readCollection(name);
      let next = name === "gallery" ? local : mergeImages(saved, local);
      if (name === "site" && Array.isArray(next.services)) {
        next = { ...next, services: next.services.map((s) => (s.day === 3 ? { ...s, hour: 18, minute: 30, label: "6:30pm", time: "6:30", meridiem: "PM" } : s)) };
      }
      if (name === "events" && Array.isArray(next)) {
        next = next.map((e) => (e.id === "ev-wed" ? { ...e, time: "6:30pm" } : e));
      }
      if (JSON.stringify(next) !== JSON.stringify(saved)) {
        await writeCollection(name, next);
        changed.push(name);
      }
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, changed });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: err.status || 500 });
  }
}
