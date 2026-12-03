import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const ADMIN_PHONE = process.env.ADMIN_PHONE || "8588883189";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "OriginAdmin@2026";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "origin-agency-admin-secret-key-2026";
const COOKIE_NAME = "origin_admin_session";

function makeToken(phone: string): string {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(phone)
    .digest("hex");
}

function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, "").slice(-10);
}

export async function GET(req: NextRequest) {
  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  const expected = makeToken(normalizePhone(ADMIN_PHONE));
  if (cookie && cookie === expected) {
    return NextResponse.json({ authenticated: true });
  }
  return NextResponse.json({ authenticated: false }, { status: 401 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const phone = normalizePhone(String(body.phone || ""));
    const password = String(body.password || "");

    if (phone !== normalizePhone(ADMIN_PHONE) || password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { authenticated: false, error: "Invalid phone number or password." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(COOKIE_NAME, makeToken(phone), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
