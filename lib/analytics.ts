import { getDb } from "./db";
import { allMissionsList } from "./missions/all-missions";
import { SKILLS, Skill } from "./engine/types";

export type Timeframe = "week" | "month" | "all";

export interface AnalyticsSnapshot {
  hasData: boolean;
  stats: {
    completedMissions: number;
    totalMissions: number;
    learningPoints: number;
    skillsPracticed: number;
    totalSkills: number;
    learningProgress: number;
    scenarioAccuracy: number | null;
    learningStreak: number;
  };
  weeklyActivity: { date: string; label: string; activities: number; points: number }[];
  skillsProgress: { skill: string; label: string; mastery: number; earned: number; possible: number }[];
  missionCompletion: {
    completed: number;
    pending: number;
    items: { id: string; title: string; location: string; completed: boolean; bestAccuracy: number | null; bestPoints: number | null }[];
  };
  performanceTrend: { label: string; accuracy: number; points: number; missionId: string }[];
  preventionStagesCompleted: string[];
  achievements: { badgeKey: string; unlockedAt: number }[];
  recommendation: {
    title: string;
    reason: string;
    href: string;
    cta: string;
  };
  recentEvents: { id: string; eventType: string; category: string; points: number; createdAt: number }[];
}

function getTimeframeStart(tf: Timeframe): number {
  const now = Date.now();
  if (tf === "week") return now - 7 * 24 * 60 * 60 * 1000;
  if (tf === "month") return now - 30 * 24 * 60 * 60 * 1000;
  return 0;
}

export function computeAnalytics(ownerKey: string | null, timeframe: Timeframe = "all"): AnalyticsSnapshot {
  const totalMissions = allMissionsList.length;
  const totalSkills = Object.keys(SKILLS).length;
  const totalPreventionStages = 4;

  const emptyWeekly = buildLast7DaysSkeleton();

  if (!ownerKey) {
    return {
      hasData: false,
      stats: {
        completedMissions: 0,
        totalMissions,
        learningPoints: 0,
        skillsPracticed: 0,
        totalSkills,
        learningProgress: 0,
        scenarioAccuracy: null,
        learningStreak: 0,
      },
      weeklyActivity: emptyWeekly,
      skillsProgress: (Object.keys(SKILLS) as Skill[]).map((k) => ({
        skill: k,
        label: SKILLS[k].label,
        mastery: 0,
        earned: 0,
        possible: 0,
      })),
      missionCompletion: {
        completed: 0,
        pending: totalMissions,
        items: allMissionsList.map((m) => ({
          id: m.id,
          title: m.title,
          location: m.location,
          completed: false,
          bestAccuracy: null,
          bestPoints: null,
        })),
      },
      performanceTrend: [],
      preventionStagesCompleted: [],
      achievements: [],
      recommendation: {
        title: "Mission 1: The Group Chat",
        reason: "Start your first interactive mission to build bystander intervention and digital safety skills.",
        href: "/missions/group-chat",
        cta: "Start Mission 1",
      },
      recentEvents: [],
    };
  }

  const db = getDb();
  const isUser = ownerKey.startsWith("user:");
  const idVal = ownerKey.slice(ownerKey.indexOf(":") + 1);
  const whereCol = isUser ? "user_id" : "guest_id";
  const since = getTimeframeStart(timeframe);

  const completions = db
    .prepare(
      `SELECT mission_id, points, accuracy, completed_at
       FROM mission_completions
       WHERE ${whereCol} = ? AND completed_at >= ?
       ORDER BY completed_at ASC`
    )
    .all(idVal, since) as { mission_id: string; points: number; accuracy: number; completed_at: number }[];

  const allCompletions = db
    .prepare(
      `SELECT mission_id, points, accuracy, completed_at
       FROM mission_completions
       WHERE ${whereCol} = ?
       ORDER BY completed_at ASC`
    )
    .all(idVal) as { mission_id: string; points: number; accuracy: number; completed_at: number }[];

  const events = db
    .prepare(
      `SELECT id, event_type, category, points, created_at
       FROM learning_events
       WHERE ${whereCol} = ? AND created_at >= ?
       ORDER BY created_at DESC`
    )
    .all(idVal, since) as { id: string; event_type: string; category: string; points: number; created_at: number }[];

  const allEvents = db
    .prepare(`SELECT points, created_at FROM learning_events WHERE ${whereCol} = ? ORDER BY created_at DESC`)
    .all(idVal) as { points: number; created_at: number }[];

  const skillRows = db
    .prepare(`SELECT skill, earned, possible FROM skill_progress WHERE owner_key = ?`)
    .all(ownerKey) as { skill: string; earned: number; possible: number }[];

  const stageRows = db
    .prepare(`SELECT stage FROM prevention_progress WHERE owner_key = ?`)
    .all(ownerKey) as { stage: string }[];

  const achievementRows = db
    .prepare(`SELECT badge_key, unlocked_at FROM achievements WHERE owner_key = ? ORDER BY unlocked_at DESC`)
    .all(ownerKey) as { badge_key: string; unlocked_at: number }[];

  const uniqueCompletedSet = new Set(allCompletions.map((c) => c.mission_id));
  const completedMissions = uniqueCompletedSet.size;
  const learningPoints = events.reduce((sum, e) => sum + e.points, 0);
  const skillsPracticed = skillRows.filter((s) => s.possible > 0).length;
  const preventionStagesCompleted = stageRows.map((r) => r.stage);

  // Transparent Learning Progress rule:
  // (unique completed missions + unique completed prevention stages) / (totalMissions + totalPreventionStages)
  const learningProgress = Math.round(
    ((completedMissions + preventionStagesCompleted.length) / (totalMissions + totalPreventionStages)) * 100
  );

  const scenarioAccuracy =
    completions.length > 0
      ? Math.round(completions.reduce((sum, c) => sum + c.accuracy, 0) / completions.length)
      : null;

  const learningStreak = computeStreakDays(allEvents.map((e) => e.created_at));

  // Chart A: Weekly Learning Activity (last 7 UTC days)
  const weeklyMap = new Map(emptyWeekly.map((d) => [d.date, { ...d }]));
  for (const ev of allEvents) {
    const dayKey = new Date(ev.created_at).toISOString().slice(0, 10);
    const bucket = weeklyMap.get(dayKey);
    if (bucket) {
      bucket.activities += 1;
      bucket.points += ev.points;
    }
  }
  const weeklyActivity = Array.from(weeklyMap.values());

  // Chart B: Prevention Skills Progress
  const skillByKey = new Map(skillRows.map((s) => [s.skill, s]));
  const skillsProgress = (Object.keys(SKILLS) as Skill[]).map((k) => {
    const row = skillByKey.get(k);
    const earned = row?.earned ?? 0;
    const possible = row?.possible ?? 0;
    const mastery = possible > 0 ? Math.round((earned / possible) * 100) : 0;
    return { skill: k, label: SKILLS[k].label, mastery, earned, possible };
  });

  // Chart C: Mission Completion
  const missionItems = allMissionsList.map((m) => {
    const runs = allCompletions.filter((c) => c.mission_id === m.id);
    return {
      id: m.id,
      title: m.title,
      location: m.location,
      completed: runs.length > 0,
      bestAccuracy: runs.length > 0 ? Math.max(...runs.map((r) => r.accuracy)) : null,
      bestPoints: runs.length > 0 ? Math.max(...runs.map((r) => r.points)) : null,
    };
  });

  // Chart D: Performance Trend
  const performanceTrend = completions.map((c, idx) => ({
    label: `#${idx + 1} ${new Date(c.completed_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`,
    accuracy: c.accuracy,
    points: c.points,
    missionId: c.mission_id,
  }));

  // Rule-based Adaptive Learning Recommendation
  const recommendation = computeRecommendation(missionItems, skillsProgress, preventionStagesCompleted);

  return {
    hasData: allEvents.length > 0 || allCompletions.length > 0 || preventionStagesCompleted.length > 0,
    stats: {
      completedMissions,
      totalMissions,
      learningPoints,
      skillsPracticed,
      totalSkills,
      learningProgress,
      scenarioAccuracy,
      learningStreak,
    },
    weeklyActivity,
    skillsProgress,
    missionCompletion: {
      completed: completedMissions,
      pending: Math.max(0, totalMissions - completedMissions),
      items: missionItems,
    },
    performanceTrend,
    preventionStagesCompleted,
    achievements: achievementRows.map((a) => ({ badgeKey: a.badge_key, unlockedAt: a.unlocked_at })),
    recommendation,
    recentEvents: events.slice(0, 8).map((e) => ({
      id: e.id,
      eventType: e.event_type,
      category: e.category,
      points: e.points,
      createdAt: e.created_at,
    })),
  };
}

function buildLast7DaysSkeleton() {
  const days: { date: string; label: string; activities: number; points: number }[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setUTCDate(now.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString(undefined, { weekday: "short" });
    days.push({ date: iso, label, activities: 0, points: 0 });
  }
  return days;
}

function computeStreakDays(timestamps: number[]): number {
  if (timestamps.length === 0) return 0;
  const uniqueDays = new Set(timestamps.map((t) => new Date(t).toISOString().slice(0, 10)));
  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);
  const yesterday = new Date(today);
  yesterday.setUTCDate(today.getUTCDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  let cursor = new Date(today);
  if (!uniqueDays.has(todayKey)) {
    if (!uniqueDays.has(yesterdayKey)) return 0;
    cursor = yesterday;
  }

  let streak = 0;
  while (uniqueDays.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

function computeRecommendation(
  missions: { id: string; title: string; completed: boolean }[],
  skills: { skill: string; label: string; mastery: number; possible: number }[],
  stagesDone: string[]
) {
  const uncompleted = missions.find((m) => !m.completed);
  const practicedSkills = skills.filter((s) => s.possible > 0).sort((a, b) => a.mastery - b.mastery);
  const weakest = practicedSkills[0];

  if (weakest && weakest.mastery < 75) {
    if (weakest.skill === "consent" || weakest.skill === "digital") {
      return {
        title: "Strengthen Digital Consent & Privacy",
        reason: `Your ${weakest.label} mastery is currently ${weakest.mastery}%. Practicing Mission 2 and the Digital Safety Checkup will reinforce boundary skills.`,
        href: "/missions/control-challenge",
        cta: "Practice Control Challenge",
      };
    }
    return {
      title: "Build Bystander & Ally Confidence",
      reason: `Your ${weakest.label} mastery is ${weakest.mastery}%. Try Be the Ally to practice calm, non-escalating support.`,
      href: "/missions/be-the-ally",
      cta: "Practice Be the Ally",
    };
  }

  if (uncompleted) {
    return {
      title: `Next Mission: ${uncompleted.title}`,
      reason: "Continue your learning path by completing the next interactive scenario.",
      href: `/missions/${uncompleted.id}`,
      cta: `Play ${uncompleted.title}`,
    };
  }

  if (stagesDone.length < 4) {
    return {
      title: "Complete the Interactive Prevention Cycle",
      reason: `You have completed ${stagesDone.length} of 4 prevention stages. Finish the remaining stages to solidify your habits.`,
      href: "/prevention-cycle",
      cta: "Open Prevention Cycle",
    };
  }

  return {
    title: "Explore HerShield City & Digital Safety",
    reason: "Great consistency! Test your real-world readiness in the Digital Safety Checkup or explore HerShield City.",
    href: "/digital-safety",
    cta: "Take Safety Checkup",
  };
}
