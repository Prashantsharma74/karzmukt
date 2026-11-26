import { NextResponse } from "next/server";
import { adminPassword, clearCookie, isAdmin, sessionCookie, signSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ok: await isAdmin() });
}

export async function POST(request: Request) {
  let body: { password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a password." }, { status: 400 });
  }
  if ((body.password ?? "") !== adminPassword()) {
    return NextResponse.json({ error: "That password is not right." }, { status: 401 });
  }
  const cookie = sessionCookie(signSession());
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}

export async function DELETE() {
  const cookie = clearCookie();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
