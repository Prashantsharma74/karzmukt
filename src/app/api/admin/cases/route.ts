import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listCases, updateCase } from "@/lib/store";
import type { CaseStatus } from "@/lib/types";
import { STATUSES } from "@/lib/types";

export const dynamic = "force-dynamic";

const allowed = new Set(STATUSES.map((item) => item.id));

async function guard() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Sign in to the desk first." }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const cases = await listCases();
  return NextResponse.json({ cases });
}

export async function PATCH(request: Request) {
  const denied = await guard();
  if (denied) return denied;
  let body: { id?: string; status?: CaseStatus; clientUpdate?: string; internalNote?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON body." }, { status: 400 });
  }
  if (!body.id) return NextResponse.json({ error: "Missing case id." }, { status: 400 });
  if (body.status && !allowed.has(body.status)) {
    return NextResponse.json({ error: "Unknown status." }, { status: 400 });
  }
  const updated = await updateCase(body.id, {
    status: body.status,
    clientUpdate: body.clientUpdate,
    internalNote: body.internalNote,
  });
  if (!updated) return NextResponse.json({ error: "Case not found." }, { status: 404 });
  return NextResponse.json({ case: updated });
}
