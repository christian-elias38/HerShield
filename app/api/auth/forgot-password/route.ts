import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { hashToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    if (!email) {
      return NextResponse.json({ error: "Please enter your email address." }, { status: 400 });
    }

    const db = getDb();
    const user = db.prepare("SELECT id FROM users WHERE email = ?").get(email) as { id: string } | undefined;

    if (!user) {
      return NextResponse.json({
        message: "If an account exists for this email, a password reset link has been generated.",
      });
    }

    const token = crypto.randomBytes(24).toString("hex");
    const now = Date.now();
    db.prepare(
      "INSERT INTO password_resets (id, user_id, token_hash, expires_at, used, created_at) VALUES (?, ?, ?, ?, 0, ?)"
    ).run(crypto.randomUUID(), user.id, hashToken(token), now + 1000 * 60 * 30, now);

    // Local/hackathon mode: return reset token in development when no SMTP provider is configured
    return NextResponse.json({
      message: "Password reset token created. Enter the token below to set a new password.",
      demoResetToken: process.env.SMTP_HOST ? undefined : token,
    });
  } catch {
    return NextResponse.json({ error: "Unable to process password reset request." }, { status: 500 });
  }
}
