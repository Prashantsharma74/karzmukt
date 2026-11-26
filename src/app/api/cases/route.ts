import { NextResponse } from "next/server";
import { createCase } from "@/lib/store";
import { toPublicCase } from "@/lib/types";
import { validateCase } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON body." }, { status: 400 });
  }
  const parsed = validateCase(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const created = await createCase(parsed.value);
  return NextResponse.json({ case: toPublicCase(created) });
}
