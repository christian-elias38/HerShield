import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { createSession, hashPassword, SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const confirmPassword = String(body.confirmPassword || "");
    const language = body.language === "am" || body.language === "om" ? body.language : "en";
    const acceptedTerms = Boolean(body.acceptedTerms);

    if (fullName.length < 2) {
      return NextResponse.json({ error: "Please enter your full name (at least 2 characters)." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters long." }, { status: 400 });
    }
    if (password !== confirmPassword) {
      return NextResponse.json({ error: "Passwords do not match." }, { status: 400 });
    }
    if (!acceptedTerms) {
      return NextResponse.json({ error: "Please acknowledge the privacy and terms notice." }, { status: 400 });
    }

    const db = getDb();
    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const userId = crypto.randomUUID();
    const now = Date.now();
    const passwordHash = hashPassword(password);

    db.prepare(
      "INSERT INTO users (id, full_name, email, password_hash, language, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
    ).run(userId, fullName, email, passwordHash, language, now, now);

    const { token, expiresAt } = createSession(userId, true);
    const res = NextResponse.json({
      user: { id: userId, fullName, email, language, createdAt: now },
    }, { status: 201 });

    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: new Date(expiresAt),
    });

    return res;
  } catch {
    return NextResponse.json({ error: "Unable to complete registration. Please try again." }, { status: 500 });
  }
}
