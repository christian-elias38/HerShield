import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureGuestId, getCurrentActor, GUEST_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const actor = getCurrentActor();
    let userId: string | null = actor.user?.id ?? null;
    let guestId: string | null = actor.guestId;
    let needsGuestCookie = false;

    if (!userId && !guestId) {
      guestId = ensureGuestId();
      needsGuestCookie = true;
    }

    const ownerKey = userId ? `user:${userId}` : `guest:${guestId}`;
    const body = await req.json();
    const db = getDb();
    const now = Date.now();

    if (body.type === "mission") {
      const missionId = String(body.missionId || "");
      const points = Math.max(0, Number(body.points || 0));
      const accuracy = Math.min(100, Math.max(0, Number(body.accuracy || 0)));
      const choices = body.choices || {};
      const skills = Array.isArray(body.skills) ? body.skills : [];

      db.prepare(
        `INSERT INTO mission_completions (id, user_id, guest_id, mission_id, points, accuracy, choices_json, completed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(crypto.randomUUID(), userId, guestId, missionId, points, accuracy, JSON.stringify(choices), now);

      db.prepare(
        `INSERT INTO learning_events (id, user_id, guest_id, event_type, category, points, metadata_json, created_at)
         VALUES (?, ?, ?, 'mission_completed', ?, ?, ?, ?)`
      ).run(crypto.randomUUID(), userId, guestId, missionId, points, JSON.stringify({ accuracy }), now);

      const upsertSkill = db.prepare(
        `INSERT INTO skill_progress (id, owner_key, user_id, guest_id, skill, earned, possible, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(owner_key, skill) DO UPDATE SET
           earned = skill_progress.earned + excluded.earned,
           possible = skill_progress.possible + excluded.possible,
           updated_at = excluded.updated_at`
      );

      for (const s of skills) {
        if (s && typeof s.skill === "string") {
          upsertSkill.run(
            crypto.randomUUID(),
            ownerKey,
            userId,
            guestId,
            s.skill,
            Math.max(0, Number(s.earned || 0)),
            Math.max(0, Number(s.possible || 0)),
            now
          );
        }
      }

      db.prepare(
        `INSERT OR IGNORE INTO achievements (id, owner_key, user_id, guest_id, badge_key, unlocked_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(crypto.randomUUID(), ownerKey, userId, guestId, `mission:${missionId}`, now);
    } else if (body.type === "prevention_stage") {
      const stage = String(body.stage || "");
      if (!stage) return NextResponse.json({ error: "Missing stage." }, { status: 400 });

      db.prepare(
        `INSERT OR IGNORE INTO prevention_progress (id, owner_key, user_id, guest_id, stage, completed_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(crypto.randomUUID(), ownerKey, userId, guestId, stage, now);

      db.prepare(
        `INSERT INTO learning_events (id, user_id, guest_id, event_type, category, points, metadata_json, created_at)
         VALUES (?, ?, ?, 'prevention_stage', ?, 15, '{}', ?)`
      ).run(crypto.randomUUID(), userId, guestId, stage, now);
    } else if (body.type === "safety_checkup") {
      const score = Math.max(0, Number(body.score || 0));
      const maxScore = Math.max(1, Number(body.maxScore || 7));
      const answers = body.answers || {};
      const recommendations = body.recommendations || [];

      db.prepare(
        `INSERT INTO safety_checkups (id, user_id, guest_id, score, max_score, answers_json, recommendations_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(crypto.randomUUID(), userId, guestId, score, maxScore, JSON.stringify(answers), JSON.stringify(recommendations), now);

      db.prepare(
        `INSERT INTO learning_events (id, user_id, guest_id, event_type, category, points, metadata_json, created_at)
         VALUES (?, ?, ?, 'safety_checkup', 'digital_safety', 20, ?, ?)`
      ).run(crypto.randomUUID(), userId, guestId, JSON.stringify({ score, maxScore }), now);
    } else if (body.type === "ally_scenario" || body.type === "city_npc" || body.type === "choose_respect") {
      const category = String(body.category || "choose_respect");
      const points = Math.max(0, Number(body.points || 10));
      db.prepare(
        `INSERT INTO learning_events (id, user_id, guest_id, event_type, category, points, metadata_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(crypto.randomUUID(), userId, guestId, body.type, category, points, JSON.stringify(body.metadata || {}), now);

      if (body.type === "choose_respect" && Array.isArray(body.skills)) {
        const upsertSkill = db.prepare(
          `INSERT INTO skill_progress (id, owner_key, user_id, guest_id, skill, earned, possible, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(owner_key, skill) DO UPDATE SET
             earned = skill_progress.earned + excluded.earned,
             possible = skill_progress.possible + excluded.possible,
             updated_at = excluded.updated_at`
        );
        for (const s of body.skills) {
          if (s && typeof s.skill === "string") {
            upsertSkill.run(
              crypto.randomUUID(),
              ownerKey,
              userId,
              guestId,
              s.skill,
              Math.max(0, Number(s.earned || 0)),
              Math.max(0, Number(s.possible || 0)),
              now
            );
          }
        }
        db.prepare(
          `INSERT OR IGNORE INTO achievements (id, owner_key, user_id, guest_id, badge_key, unlocked_at)
           VALUES (?, ?, ?, ?, ?, ?)`
        ).run(crypto.randomUUID(), ownerKey, userId, guestId, `choose_respect:${category}`, now);
      }
    } else {
      return NextResponse.json({ error: "Unknown progress event type." }, { status: 400 });
    }

    const res = NextResponse.json({ ok: true });
    if (needsGuestCookie && guestId) {
      res.cookies.set(GUEST_COOKIE, guestId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 90,
      });
    }
    return res;
  } catch {
    return NextResponse.json({ error: "Unable to record learning progress." }, { status: 500 });
  }
}
