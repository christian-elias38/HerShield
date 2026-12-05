import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentActor, hashPassword, SESSION_COOKIE, verifyPassword } from "@/lib/auth";

export async function PATCH(req: NextRequest) {
  const actor = getCurrentActor();
  if (!actor.user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const db = getDb();
    const now = Date.now();

    if (body.action === "password") {
      const currentPassword = String(body.currentPassword || "");
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 8) {
        return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
      }
      const userRow = db.prepare("SELECT password_hash FROM users WHERE id = ?").get(actor.user.id) as { password_hash: string };
      if (!verifyPassword(currentPassword, userRow.password_hash)) {
        return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
      }
      db.prepare("UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?").run(hashPassword(newPassword), now, actor.user.id);
      return NextResponse.json({ ok: true, message: "Password updated successfully." });
    }

    const fullName = body.fullName !== undefined ? String(body.fullName).trim() : actor.user.fullName;
    const language = body.language === "am" || body.language === "om" || body.language === "en" ? body.language : actor.user.language;

    if (fullName.length < 2) {
      return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
    }

    db.prepare("UPDATE users SET full_name = ?, language = ?, updated_at = ? WHERE id = ?").run(fullName, language, now, actor.user.id);

    return NextResponse.json({
      user: { ...actor.user, fullName, language },
    });
  } catch {
    return NextResponse.json({ error: "Unable to update profile." }, { status: 500 });
  }
}

export async function DELETE() {
  const actor = getCurrentActor();
  if (!actor.user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const db = getDb();
  const uid = actor.user.id;
  db.prepare("DELETE FROM mission_completions WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM learning_events WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM skill_progress WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM safety_checkups WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM prevention_progress WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM achievements WHERE user_id = ?").run(uid);
  db.prepare("DELETE FROM users WHERE id = ?").run(uid);

  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
