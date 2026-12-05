import { Mission } from "../engine/types";
import { groupChat } from "./group-chat";

export const controlChallenge: Mission = {
  id: "control-challenge",
  title: "The Control Challenge",
  location: "Community Cafe",
  objective: "Understand digital coercion, consent, privacy boundaries, and healthy respect in relationships.",
  intro:
    "Over coffee near campus, a friend tells Beka that 'real loyalty' means having his girlfriend Hanna's social media passwords and live location. Beka asks what you think. All characters are fictional.",
  nodes: [
    {
      id: "passwords",
      prompt: "Beka's friends are laughing and telling him to demand Hanna's password tonight. What do you say?",
      chat: [
        { from: "Kaleb", text: "If she has nothing to hide, she'll give you her login right now." },
        { from: "Beka", text: "I don't know... maybe it's normal to share passwords?" },
      ],
      choices: [
        {
          id: "agree",
          text: "Agree with Kaleb: \"Yeah, checking her phone keeps things honest.\"",
          quality: "harmful",
          outcome: "Beka feels pressured to demand access to Hanna's private accounts, creating fear and distrust.",
          affected: "Hanna, whose privacy and autonomy are violated, and Beka, who learns controlling habits.",
          risks: "Demanding passwords or tracking location is digital coercion, a form of technology-facilitated abuse.",
          saferAlternative: "Remind Beka that trust comes from mutual respect, not surveillance.",
          objective: "Privacy is a right in every relationship; surveillance is not care.",
          scores: { consent: 0, empathy: 0, digital: 0, accountability: 0 },
        },
        {
          id: "quiet",
          text: "Shrug and change the subject to football.",
          quality: "okay",
          outcome: "The conversation moves on, but Kaleb's advice goes unchallenged and Beka still thinks it might be normal.",
          affected: "Beka and Hanna, who miss a chance to hear a healthy perspective.",
          risks: "Unchallenged peer norms often reinforce controlling behavior.",
          saferAlternative: "A brief, calm comment can plant a healthier perspective without starting a fight.",
          objective: "Speaking up calmly among peers helps reshape unhealthy norms.",
          scores: { consent: 1, empathy: 1, nonEscalation: 2, accountability: 1 },
        },
        {
          id: "boundary",
          text: "Say calmly: \"Trust doesn't mean reading someone's private messages. Everyone deserves privacy.\"",
          quality: "best",
          outcome: "Beka nods, relieved someone said it. Kaleb goes quiet, and the table shifts to talking about respectful boundaries.",
          affected: "Beka, who gets support to resist peer pressure, and Hanna, whose boundaries are respected.",
          risks: "Kaleb might tease you for a second, so keep your tone relaxed and matter-of-fact.",
          objective: "Healthy relationships are built on consent and mutual respect, never digital surveillance.",
          scores: { consent: 3, empathy: 3, digital: 3, nonEscalation: 3, accountability: 3 },
        },
      ],
    },
    {
      id: "location",
      prompt: "Later, Beka asks you privately if turning on permanent location tracking without telling Hanna is okay 'just for safety'.",
      choices: [
        {
          id: "secret",
          text: "Say \"If it's for her safety and she doesn't know, it won't hurt.\"",
          quality: "harmful",
          outcome: "Secret tracking violates consent and breaks trust completely if discovered.",
          affected: "Hanna, who is tracked without her knowledge or consent.",
          risks: "Secret location tracking is covert surveillance and cyberstalking.",
          saferAlternative: "Explain that safety tools only work ethically when both people openly consent.",
          objective: "Covert tracking is never justified; consent is always required.",
          scores: { consent: 0, digital: 0, empathy: 0 },
        },
        {
          id: "consent-check",
          text: "Explain: \"Tracking someone without asking isn't safety—it's control. If you're worried, talk openly and respect her answer.\"",
          quality: "best",
          outcome: "Beka thanks you for being honest and decides to ask Hanna how she prefers to stay in touch when traveling late.",
          affected: "Both Beka and Hanna, who build communication based on consent.",
          risks: "None—clear, respectful honesty protects everyone.",
          objective: "Digital consent means asking openly and accepting 'no' with respect.",
          scores: { consent: 3, digital: 3, empathy: 2, safeSupport: 2, accountability: 3 },
        },
      ],
    },
  ],
  nextMissionByWeakSkill: {
    consent: { id: "be-the-ally", title: "Be the Ally" },
    digital: { id: "group-chat", title: "The Group Chat" },
    empathy: { id: "be-the-ally", title: "Be the Ally" },
  },
};

export const beTheAlly: Mission = {
  id: "be-the-ally",
  title: "Be the Ally",
  location: "Youth Hub",
  objective: "Practice listening without judgment, avoiding victim-blaming, and supporting an affected person on their terms.",
  intro:
    "At the Youth Hub, your classmate Makeda quietly tells you that someone created a fake account using her photos and is sending harassing messages to her contacts. All characters are fictional.",
  nodes: [
    {
      id: "listen",
      prompt: "Makeda looks overwhelmed and says she is worried people will blame her. How do you respond first?",
      choices: [
        {
          id: "blame",
          text: "Ask: \"Why did you post those photos publicly in the first place?\"",
          quality: "harmful",
          outcome: "Makeda shuts down and regrets telling you. She feels blamed for someone else's abuse.",
          affected: "Makeda, who now feels isolated and less likely to seek safe support.",
          risks: "Victim-blaming silences people experiencing harassment.",
          saferAlternative: "Reassure her immediately: \"This is not your fault.\"",
          objective: "Responsibility always belongs to the person causing harm, never the target.",
          scores: { empathy: 0, safeSupport: 0, accountability: 0 },
        },
        {
          id: "take-over",
          text: "Take her phone to message the fake account yourself and warn them off.",
          quality: "harmful",
          outcome: "Makeda feels even more anxious because she lost control of the situation, and the harasser escalates.",
          affected: "Makeda, who loses agency, and potentially your own safety if the harasser targets you.",
          risks: "Acting without permission or confronting harassers can escalate danger.",
          saferAlternative: "Ask what she wants to do and keep her in charge of every step.",
          objective: "Supportive allies never take over or escalate without consent.",
          scores: { consent: 0, nonEscalation: 0, safeSupport: 1 },
        },
        {
          id: "validate",
          text: "Say: \"I'm really glad you told me. None of this is your fault. What feels most helpful to you right now?\"",
          quality: "best",
          outcome: "Makeda breathes out and says she wants help reporting the fake account and tightening her privacy settings.",
          affected: "Makeda, who feels heard, believed, and in control of her choices.",
          risks: "None—listening without judgment is the foundation of safe support.",
          objective: "Believe, avoid blame, and ask what support the person wants.",
          scores: { empathy: 3, consent: 3, safeSupport: 3, nonEscalation: 3 },
        },
      ],
    },
    {
      id: "action",
      prompt: "Makeda asks for help documenting and reporting the fake account safely. What is the best next step?",
      choices: [
        {
          id: "post-story",
          text: "Post screenshots on your own social media story to expose the fake account.",
          quality: "harmful",
          outcome: "Sharing screenshots publicly draws even more attention to her photos and increases her distress.",
          affected: "Makeda, whose privacy is further exposed.",
          risks: "Publicly reposting abuse spreads harm and can trigger retaliation.",
          saferAlternative: "Report directly through the platform and keep evidence private.",
          objective: "Never redistribute harmful content publicly.",
          scores: { digital: 0, consent: 0, nonEscalation: 0 },
        },
        {
          id: "safe-report",
          text: "Sit with her as she reports the fake account to the platform, saves private evidence, and reviews her account security.",
          quality: "best",
          outcome: "Together you submit the impersonation report, enable 2FA on her account, and check trusted campus support options.",
          affected: "Makeda, who regains safety and confidence while staying in control.",
          risks: "Remind her that she can pause anytime if it feels overwhelming.",
          objective: "Practical, consent-led support empowers without taking control.",
          scores: { digital: 3, safeSupport: 3, consent: 3, empathy: 2, accountability: 2 },
        },
      ],
    },
  ],
  nextMissionByWeakSkill: {
    digital: { id: "control-challenge", title: "The Control Challenge" },
    safeSupport: { id: "group-chat", title: "The Group Chat" },
  },
};

export const allMissionsList: Mission[] = [groupChat, controlChallenge, beTheAlly];

export const allMissionsMap: Record<string, Mission> = {
  [groupChat.id]: groupChat,
  [controlChallenge.id]: controlChallenge,
  [beTheAlly.id]: beTheAlly,
};
