import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, SESSION_COOKIE, verifyPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const remember = body.remember !== false;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const db = getDb();
    const row = db
      .prepare("SELECT id, full_name, email, password_hash, language, created_at FROM users WHERE email = ?")
      .get(email) as
      | { id: string; full_name: string; email: string; password_hash: string; language: string; created_at: number }
      | undefined;

    if (!row || !verifyPassword(password, row.password_hash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const { token, expiresAt } = createSession(row.id, remember);
    const res = NextResponse.json({
      user: {
        id: row.id,
        fullName: row.full_name,
        email: row.email,
        language: row.language === "am" || row.language === "om" ? row.language : "en",
        createdAt: row.created_at,
      },
    });

    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: remember ? new Date(expiresAt) : undefined,
    });

    return res;
  } catch {
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}
