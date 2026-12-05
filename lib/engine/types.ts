export type Skill = "consent" | "empathy" | "nonEscalation" | "digital" | "safeSupport" | "accountability";

export const SKILLS: Record<Skill, { label: string; lesson: string }> = {
  consent: { label: "Respect for consent", lesson: "Private images and messages belong to the person they are about." },
  empathy: { label: "Empathy", lesson: "Imagine how the targeted person feels before you act." },
  nonEscalation: { label: "Non-escalation", lesson: "Choose calm responses that do not put anyone at greater risk." },
  digital: { label: "Responsible digital behavior", lesson: "Do not share, forward or screenshot harmful content for others." },
  safeSupport: { label: "Safe support", lesson: "Ask what help the person wants and point to trusted reporting options." },
  accountability: { label: "Accountability", lesson: "Take responsibility for your own part, including staying silent." },
};

export type Quality = "best" | "okay" | "harmful";

export interface Choice {
  id: string;
  text: string;
  quality: Quality;
  outcome: string;       // what happens right away
  affected: string;      // who could be affected
  risks: string;         // safety risks
  saferAlternative?: string;
  objective: string;     // learning objective link
  scores: Partial<Record<Skill, number>>; // 0-3 each
}

export interface MissionNode {
  id: string;
  prompt: string;
  chat?: { from: string; text: string }[];
  choices: Choice[];
}

export interface Mission {
  id: string;
  title: string;
  location: string;
  intro: string;
  objective: string;
  nodes: MissionNode[];
  nextMissionByWeakSkill: Partial<Record<Skill, { id: string; title: string }>>;
}

export interface Attempt { nodeId: string; choiceId: string }
