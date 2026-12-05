# HerShield (Slice 1)

Landing page, quick exit, Consequence & Empathy Engine, and Mission 1 (The Group Chat) with debrief.

    npm install
    npm run dev   # http://localhost:3000

- Missions are data: `lib/missions/*.ts`. Add a mission by exporting another `Mission` and registering it in `missions`.
- Scoring and debrief: `lib/engine/consequence.ts` (transparent, rule-based, learning performance only).
- Progress is saved to localStorage (guest mode). Supabase arrives in a later slice.
- Fonts (Fraunces, Inter) load from Google Fonts at build time, so the first build needs internet.
