import { Mission, Skill, SKILLS, Attempt } from "./types";

export const POINTS_PER_SCORE = 5;

export function findChoice(mission: Mission, nodeId: string, choiceId: string) {
  const node = mission.nodes.find((n) => n.id === nodeId)!;
  return node.choices.find((c) => c.id === choiceId)!;
}

/** Final decision per node = the last choice the player confirmed. Retries are never penalised. */
export function buildDebrief(mission: Mission, finalChoices: Record<string, string>, attempts: Attempt[]) {
  const earned: Record<Skill, number> = { consent: 0, empathy: 0, nonEscalation: 0, digital: 0, safeSupport: 0, accountability: 0 };
  const possible: Record<Skill, number> = { ...earned };

  for (const node of mission.nodes) {
    const chosen = findChoice(mission, node.id, finalChoices[node.id]);
    for (const skill of Object.keys(SKILLS) as Skill[]) {
      const best = Math.max(...node.choices.map((c) => c.scores[skill] ?? 0));
      possible[skill] += best;
      earned[skill] += chosen.scores[skill] ?? 0;
    }
  }

  const skills = (Object.keys(SKILLS) as Skill[])
    .filter((s) => possible[s] > 0)
    .map((s) => ({ skill: s, label: SKILLS[s].label, earned: earned[s], possible: possible[s], ratio: earned[s] / possible[s] }));

  const points = skills.reduce((sum, s) => sum + s.earned, 0) * POINTS_PER_SCORE;
  const needsPractice = skills.filter((s) => s.ratio < 0.7).sort((a, b) => a.ratio - b.ratio);
  const weakest = needsPractice[0]?.skill;
  const next = (weakest && mission.nextMissionByWeakSkill[weakest]) || Object.values(mission.nextMissionByWeakSkill)[0];

  return {
    decisions: mission.nodes.map((n) => ({
      prompt: n.prompt,
      choice: findChoice(mission, n.id, finalChoices[n.id]),
      tries: attempts.filter((a) => a.nodeId === n.id).length,
    })),
    skills, points, needsPractice, next,
  };
}

/** Guest-mode progress: stored only in this browser, learning data only. */
export function saveProgress(missionId: string, points: number, skills: { skill: Skill; ratio: number }[]) {
  try {
    const key = "hershield.progress";
    const data = JSON.parse(localStorage.getItem(key) || "{}");
    data[missionId] = { points, mastery: Object.fromEntries(skills.map((s) => [s.skill, Math.round(s.ratio * 100)])), at: Date.now() };
    localStorage.setItem(key, JSON.stringify(data));
  } catch { /* storage unavailable: progress simply isn't saved */ }
}
