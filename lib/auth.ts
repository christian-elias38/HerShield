import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";

export const SESSION_COOKIE = "hershield_session";
export const GUEST_COOKIE = "hershield_guest";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  language: "en" | "am" | "om";
  createdAt: number;
}

export interface ActorIdentity {
  user: AuthUser | null;
  guestId: string | null;
  ownerKey: string | null;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const target = Buffer.from(hashHex, "hex");
  if (derived.length !== target.length) return false;
  return crypto.timingSafeEqual(derived, target);
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function createSession(userId: string, remember = true): { token: string; expiresAt: number } {
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const now = Date.now();
  const ttl = remember ? 1000 * 60 * 60 * 24 * 30 : 1000 * 60 * 60 * 24;
  const expiresAt = now + ttl;
  db.prepare("INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(crypto.randomUUID(), userId, tokenHash, expiresAt, now);
  return { token, expiresAt };
}

export function deleteSessionByToken(token: string) {
  const db = getDb();
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
}

export function getUserFromToken(token: string | undefined): AuthUser | null {
  if (!token) return null;
  const db = getDb();
  const row = db.prepare(`
    SELECT u.id, u.full_name, u.email, u.language, u.created_at, s.expires_at
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ?
  `).get(hashToken(token)) as
    | { id: string; full_name: string; email: string; language: string; created_at: number; expires_at: number }
    | undefined;

  if (!row) return null;
  if (row.expires_at < Date.now()) {
    deleteSessionByToken(token);
    return null;
  }
  const lang = row.language === "am" || row.language === "om" ? row.language : "en";
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    language: lang,
    createdAt: row.created_at,
  };
}

export function getCurrentActor(): ActorIdentity {
  const cookieStore = cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE)?.value;
  const user = getUserFromToken(sessionToken);
  if (user) {
    return { user, guestId: null, ownerKey: `user:${user.id}` };
  }
  const guestId = cookieStore.get(GUEST_COOKIE)?.value || null;
  return { user: null, guestId, ownerKey: guestId ? `guest:${guestId}` : null };
}

export function ensureGuestId(): string {
  const cookieStore = cookies();
  const existing = cookieStore.get(GUEST_COOKIE)?.value;
  if (existing) return existing;
  return crypto.randomUUID();
}
