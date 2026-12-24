import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { listPrayerRequests, updatePrayerRequest, deletePrayerRequest } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json({ requests: await listPrayerRequests() });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: err.status || 500 });
  }
}

export async function PATCH(request) {
  try {
    const admin = await requireAdmin();
    const body = await request.json();
    const patch = { updatedAt: new Date().toISOString(), updatedBy: admin.email };
    for (const k of ["status", "notes", "assignedTo"]) if (typeof body[k] === "string") patch[k] = body[k].slice(0, 4000);
    if (patch.status === "replied" || patch.status === "answered" || patch.status === "confirmed") patch.handledAt = patch.updatedAt;
    return NextResponse.json({ requests: await updatePrayerRequest(body.id, patch) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: err.status || 500 });
  }
}

export async function DELETE(request) {
  try {
    await requireAdmin();
    const { id } = await request.json();
    return NextResponse.json({ requests: await deletePrayerRequest(id) });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: err.status || 500 });
  }
}
