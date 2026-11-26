import { NextResponse } from "next/server";
import { findPublic } from "@/lib/store";
import { toPublicCase } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") ?? "";
  const phone = searchParams.get("phone") ?? "";
  if (!id || !phone) {
    return NextResponse.json({ error: "Enter the case reference and the mobile number on the file." }, { status: 400 });
  }
  const found = await findPublic(id, phone);
  if (!found) {
    return NextResponse.json({ error: "No case matches that reference and mobile number." }, { status: 404 });
  }
  return NextResponse.json({ case: toPublicCase(found) });
}
