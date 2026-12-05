import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "hershield.db");

declare global {
  // eslint-disable-next-line no-var
  var __hershieldDb: DatabaseSync | undefined;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      language TEXT NOT NULL DEFAULT 'en',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS password_resets (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS mission_completions (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      guest_id TEXT,
      mission_id TEXT NOT NULL,
      points INTEGER NOT NULL,
      accuracy INTEGER NOT NULL,
      choices_json TEXT NOT NULL,
      completed_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS learning_events (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      guest_id TEXT,
      event_type TEXT NOT NULL,
      category TEXT NOT NULL,
      points INTEGER NOT NULL DEFAULT 0,
      metadata_json TEXT NOT NULL DEFAULT '{}',
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS skill_progress (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      user_id TEXT,
      guest_id TEXT,
      skill TEXT NOT NULL,
      earned INTEGER NOT NULL DEFAULT 0,
      possible INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL,
      UNIQUE(owner_key, skill)
    );

    CREATE TABLE IF NOT EXISTS safety_checkups (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      guest_id TEXT,
      score INTEGER NOT NULL,
      max_score INTEGER NOT NULL,
      answers_json TEXT NOT NULL,
      recommendations_json TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS prevention_progress (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      user_id TEXT,
      guest_id TEXT,
      stage TEXT NOT NULL,
      completed_at INTEGER NOT NULL,
      UNIQUE(owner_key, stage)
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      owner_key TEXT NOT NULL,
      user_id TEXT,
      guest_id TEXT,
      badge_key TEXT NOT NULL,
      unlocked_at INTEGER NOT NULL,
      UNIQUE(owner_key, badge_key)
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
    CREATE INDEX IF NOT EXISTS idx_missions_user ON mission_completions(user_id, completed_at);
    CREATE INDEX IF NOT EXISTS idx_missions_guest ON mission_completions(guest_id, completed_at);
    CREATE INDEX IF NOT EXISTS idx_events_user ON learning_events(user_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_events_guest ON learning_events(guest_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_skills_owner ON skill_progress(owner_key);
  `);
}

export function getDb(): DatabaseSync {
  if (!global.__hershieldDb) {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const db = new DatabaseSync(DB_PATH);
    initSchema(db);
    global.__hershieldDb = db;
  }
  return global.__hershieldDb;
}
