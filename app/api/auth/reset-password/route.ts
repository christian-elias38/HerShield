import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { hashPassword, hashToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = String(body.token || "").trim();
    const password = String(body.password || "");

    if (!token || password.length < 8) {
      return NextResponse.json({ error: "Valid reset token and a password of at least 8 characters are required." }, { status: 400 });
    }

    const db = getDb();
    const row = db
      .prepare("SELECT id, user_id, expires_at, used FROM password_resets WHERE token_hash = ?")
      .get(hashToken(token)) as { id: string; user_id: string; expires_at: number; used: number } | undefined;

    if (!row || row.used || row.expires_at < Date.now()) {
      return NextResponse.json({ error: "Reset token is invalid or has expired." }, { status: 400 });
    }

    const now = Date.now();
    db.prepare("UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?").run(hashPassword(password), now, row.user_id);
    db.prepare("UPDATE password_resets SET used = 1 WHERE id = ?").run(row.id);
    db.prepare("DELETE FROM sessions WHERE user_id = ?").run(row.user_id);

    return NextResponse.json({ ok: true, message: "Password updated. You can now sign in." });
  } catch {
    return NextResponse.json({ error: "Unable to reset password." }, { status: 500 });
  }
}
