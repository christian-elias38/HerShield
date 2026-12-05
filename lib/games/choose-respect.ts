import { Skill } from "../engine/types";

export interface RespectChoice {
  key: "A" | "B" | "C";
  text: string;
  quality: "best" | "okay" | "harmful";
  points: number;
  feedback: string;
}

export interface RespectSituation {
  id: string;
  question: string;
  takeaway: string;
  skill: Skill;
  icon: "book" | "heart" | "scale" | "shield" | "sparkles";
  choices: RespectChoice[];
}

export interface RespectLevel {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  situations: RespectSituation[];
}

export const CHOOSE_RESPECT_LEVELS: RespectLevel[] = [
  {
    id: "level-1-equality",
    number: 1,
    title: "Gender Equality",
    subtitle: "Challenge stereotypes and treat everyone with equal dignity.",
    situations: [
      {
        id: "football",
        question: "A boy says girls cannot play football. What should you do?",
        takeaway: "Respect means treating everyone equally, no matter their gender.",
        skill: "empathy",
        icon: "heart",
        choices: [
          {
            key: "A",
            text: "Agree with him.",
            quality: "harmful",
            points: 0,
            feedback: "Agreeing reinforces unfair stereotypes that exclude people based on gender.",
          },
          {
            key: "B",
            text: "Explain that everyone can play.",
            quality: "best",
            points: 30,
            feedback: "Great choice! Speaking up calmly shows that sports and opportunities belong to everyone.",
          },
          {
            key: "C",
            text: "Ignore it.",
            quality: "okay",
            points: 10,
            feedback: "Staying silent avoids conflict, but a brief, kind comment helps build a fairer culture.",
          },
        ],
      },
      {
        id: "chores-tech",
        question: "In a school coding club, someone laughs and tells a girl to 'just make the slides' instead of coding. How do you respond?",
        takeaway: "Ability and leadership have nothing to do with gender.",
        skill: "accountability",
        icon: "scale",
        choices: [
          {
            key: "A",
            text: "Say: 'Everyone on this team should get a fair turn coding and presenting.'",
            quality: "best",
            points: 30,
            feedback: "Fairness in action! Sharing technical roles equally helps everyone grow.",
          },
          {
            key: "B",
            text: "Laugh along so the group thinks you're cool.",
            quality: "harmful",
            points: 0,
            feedback: "Laughing at exclusion makes teammates feel unwelcome and undervalued.",
          },
          {
            key: "C",
            text: "Say nothing and do all the coding yourself.",
            quality: "okay",
            points: 10,
            feedback: "You avoided the joke, but inviting her into the coding task is even more supportive.",
          },
        ],
      },
      {
        id: "emotions",
        question: "A younger boy is teased for crying after losing a loved pet. What is the respectful response?",
        takeaway: "Everyone has feelings; empathy is a strength for all genders.",
        skill: "empathy",
        icon: "book",
        choices: [
          {
            key: "A",
            text: "Tell him 'boys shouldn't cry' so he toughens up.",
            quality: "harmful",
            points: 0,
            feedback: "Shaming emotions teaches boys to bottle up pain instead of seeking healthy support.",
          },
          {
            key: "B",
            text: "Walk away without checking on him.",
            quality: "okay",
            points: 10,
            feedback: "You didn't join the teasing, though a kind word could really comfort him.",
          },
          {
            key: "C",
            text: "Check in kindly and tell the teasers to give him space and respect.",
            quality: "best",
            points: 30,
            feedback: "Empathy and standing against teasing create a kinder environment for everyone.",
          },
        ],
      },
      {
        id: "rumors",
        question: "Classmates start spreading a rumor blaming a girl for unwanted attention because of what she wore. What do you do?",
        takeaway: "Responsibility for disrespect always belongs to the person who acts harmfully, never the target.",
        skill: "accountability",
        icon: "shield",
        choices: [
          {
            key: "A",
            text: "Remind them that clothing is never an excuse for disrespect.",
            quality: "best",
            points: 30,
            feedback: "Exactly right! Victim-blaming shifts responsibility away from harmful behavior.",
          },
          {
            key: "B",
            text: "Pass the rumor on to another friend to ask if it's true.",
            quality: "harmful",
            points: 0,
            feedback: "Spreading rumors multiplies the harm and hurts someone's dignity.",
          },
          {
            key: "C",
            text: "Change the subject without addressing it.",
            quality: "okay",
            points: 10,
            feedback: "Changing the topic stops you from joining in, though naming the unfairness helps more.",
          },
        ],
      },
      {
        id: "leadership",
        question: "Your class is electing a project leader. A qualified girl is told 'girls are too emotional to lead.' What do you say?",
        takeaway: "Respect means judging leadership by character, fairness, and skill.",
        skill: "safeSupport",
        icon: "sparkles",
        choices: [
          {
            key: "A",
            text: "Support her nomination based on her ideas and teamwork.",
            quality: "best",
            points: 30,
            feedback: "Supporting fair representation helps everyone's voice be heard.",
          },
          {
            key: "B",
            text: "Stay quiet and vote against her to fit in.",
            quality: "harmful",
            points: 0,
            feedback: "Letting bias decide leadership holds the whole community back.",
          },
          {
            key: "C",
            text: "Skip voting altogether.",
            quality: "okay",
            points: 10,
            feedback: "Participating fairly is a better way to challenge stereotypes.",
          },
        ],
      },
    ],
  },
  {
    id: "level-2-consent",
    number: 2,
    title: "Digital Consent",
    subtitle: "Protect privacy, passwords, and personal boundaries online.",
    situations: [
      {
        id: "password-demand",
        question: "A friend's partner asks for her social media password 'to prove she is loyal.' What is the healthiest advice?",
        takeaway: "Trust is built on respect, never surveillance or password demands.",
        skill: "consent",
        icon: "shield",
        choices: [
          {
            key: "A",
            text: "Share the password so there are no arguments.",
            quality: "harmful",
            points: 0,
            feedback: "Pressuring someone for passwords is digital coercion and violates privacy.",
          },
          {
            key: "B",
            text: "Say everyone deserves private accounts, and real trust respects boundaries.",
            quality: "best",
            points: 30,
            feedback: "Spot on! Healthy relationships respect digital privacy and consent.",
          },
          {
            key: "C",
            text: "Tell them to figure it out themselves.",
            quality: "okay",
            points: 10,
            feedback: "Giving clear, supportive perspective helps friends recognize unhealthy pressure.",
          },
        ],
      },
      {
        id: "photo-forward",
        question: "Someone sends you a private photo of a classmate without her permission. What should you do?",
        takeaway: "Private images belong to the person in them. Never forward or save them.",
        skill: "digital",
        icon: "heart",
        choices: [
          {
            key: "A",
            text: "Delete it immediately, refuse to forward it, and tell the sender it's not okay.",
            quality: "best",
            points: 30,
            feedback: "Stopping the spread immediately protects privacy and prevents further harm.",
          },
          {
            key: "B",
            text: "Send it to one close friend to ask what to do.",
            quality: "harmful",
            points: 0,
            feedback: "Forwarding to even one person spreads non-consensual content further.",
          },
          {
            key: "C",
            text: "Keep it on your phone just in case.",
            quality: "okay",
            points: 10,
            feedback: "Keeping non-consensual images puts someone's privacy at continued risk.",
          },
        ],
      },
      {
        id: "location-track",
        question: "A classmate wants to turn on secret location tracking on his girlfriend's phone 'for her safety.' What do you say?",
        takeaway: "Tracking someone without their knowledge and consent is covert surveillance.",
        skill: "consent",
        icon: "scale",
        choices: [
          {
            key: "A",
            text: "Say it's fine if he never tells her.",
            quality: "harmful",
            points: 0,
            feedback: "Secret tracking violates consent and is a form of cyberstalking.",
          },
          {
            key: "B",
            text: "Explain that safety tools must always be open and consensual.",
            quality: "best",
            points: 30,
            feedback: "Correct! Consent and transparency are essential in any safety decision.",
          },
          {
            key: "C",
            text: "Shrug and walk away.",
            quality: "okay",
            points: 10,
            feedback: "Speaking up gently can prevent someone from crossing a serious boundary.",
          },
        ],
      },
      {
        id: "group-tag",
        question: "You took a fun group photo, but one friend asks you not to post it online. What do you do?",
        takeaway: "Consent applies to every photo and post, even casual ones.",
        skill: "digital",
        icon: "book",
        choices: [
          {
            key: "A",
            text: "Respect her wish and don't post it (or crop/retake only with permission).",
            quality: "best",
            points: 30,
            feedback: "Respecting a 'no' builds real trust among friends.",
          },
          {
            key: "B",
            text: "Post it anyway because you look good in it.",
            quality: "harmful",
            points: 0,
            feedback: "Posting someone without consent ignores their boundaries.",
          },
          {
            key: "C",
            text: "Post it for just 10 minutes then delete it.",
            quality: "okay",
            points: 10,
            feedback: "Anything posted online can be screenshotted in seconds—always ask first.",
          },
        ],
      },
      {
        id: "no-means-no",
        question: "Someone keeps messaging a peer after she politely said she doesn't want to chat. What should they do?",
        takeaway: "Respecting 'no' the first time is basic digital respect.",
        skill: "nonEscalation",
        icon: "sparkles",
        choices: [
          {
            key: "A",
            text: "Stop messaging immediately and respect her boundary.",
            quality: "best",
            points: 30,
            feedback: "Respecting boundaries immediately keeps digital spaces safe for everyone.",
          },
          {
            key: "B",
            text: "Create a second account to message her again.",
            quality: "harmful",
            points: 0,
            feedback: "Using alternate accounts to bypass a boundary is harassment.",
          },
          {
            key: "C",
            text: "Send one more message asking 'why?'",
            quality: "okay",
            points: 10,
            feedback: "Accepting a boundary without demanding explanations is much more respectful.",
          },
        ],
      },
    ],
  },
  {
    id: "level-3-bystander",
    number: 3,
    title: "Safe Bystander",
    subtitle: "Support peers safely without escalating conflict or taking control.",
    situations: [
      {
        id: "calm-interrupt",
        question: "In a group chat, peers are mocking a student's appearance. How can you interrupt safely?",
        takeaway: "A calm, short boundary slows down group pile-ons without escalating.",
        skill: "nonEscalation",
        icon: "shield",
        choices: [
          {
            key: "A",
            text: "Reply calmly: 'Not okay. Leave them out of it.'",
            quality: "best",
            points: 30,
            feedback: "Short, calm boundaries show others that harassment is not accepted.",
          },
          {
            key: "B",
            text: "Insult the bullies back using harsher words.",
            quality: "harmful",
            points: 0,
            feedback: "Insulting people back escalates the conflict and can put the target at greater risk.",
          },
          {
            key: "C",
            text: "Leave the group silently.",
            quality: "okay",
            points: 10,
            feedback: "Stepping away avoids joining in, and checking in privately with the target helps too.",
          },
        ],
      },
      {
        id: "ask-first",
        question: "Your friend tells you she is being harassed online. What is the best first step?",
        takeaway: "Support without taking control: listen and ask what she wants.",
        skill: "safeSupport",
        icon: "heart",
        choices: [
          {
            key: "A",
            text: "Listen without blame and ask: 'What would feel most helpful to you right now?'",
            quality: "best",
            points: 30,
            feedback: "Keeping your friend in control of her own decisions is true allyship.",
          },
          {
            key: "B",
            text: "Grab her phone and message the harasser yourself.",
            quality: "harmful",
            points: 0,
            feedback: "Taking over without permission removes her agency and can escalate danger.",
          },
          {
            key: "C",
            text: "Tell her to delete all her accounts immediately.",
            quality: "okay",
            points: 10,
            feedback: "Instead of telling her what to do, explore safe options together on her terms.",
          },
        ],
      },
      {
        id: "fake-account-report",
        question: "Someone created a fake account impersonating your classmate. How do you help safely?",
        takeaway: "Use platform reporting tools and keep evidence private.",
        skill: "digital",
        icon: "book",
        choices: [
          {
            key: "A",
            text: "Help her report the fake account on the platform and save private evidence if she wants.",
            quality: "best",
            points: 30,
            feedback: "Practical, consent-led support helps her regain safety.",
          },
          {
            key: "B",
            text: "Share the fake account on your story so everyone sees it.",
            quality: "harmful",
            points: 0,
            feedback: "Sharing it publicly draws more unwanted attention to her.",
          },
          {
            key: "C",
            text: "Tell her to ignore it and hope it goes away.",
            quality: "okay",
            points: 10,
            feedback: "Offering practical help with reporting is much more supportive.",
          },
        ],
      },
      {
        id: "walk-home",
        question: "A classmate looks uncomfortable because someone keeps following and staring at them near the gate. What helps safely?",
        takeaway: "Distract or offer calm company without starting a physical confrontation.",
        skill: "nonEscalation",
        icon: "scale",
        choices: [
          {
            key: "A",
            text: "Walk up warmly, greet your classmate, and offer to walk with them to a busy, safe area.",
            quality: "best",
            points: 30,
            feedback: "Calmly joining them interrupts the situation safely without escalating.",
          },
          {
            key: "B",
            text: "Shove the person staring to teach them a lesson.",
            quality: "harmful",
            points: 0,
            feedback: "Physical escalation creates danger for everyone.",
          },
          {
            key: "C",
            text: "Watch from across the street.",
            quality: "okay",
            points: 10,
            feedback: "Checking in calmly is a safe and helpful way to support.",
          },
        ],
      },
      {
        id: "trusted-resource",
        question: "A friend needs deeper support beyond what classmates can offer. What should you do?",
        takeaway: "Know your limits: connect friends to trusted counselors or verified support services.",
        skill: "safeSupport",
        icon: "sparkles",
        choices: [
          {
            key: "A",
            text: "Offer to help her find a trusted school counselor or verified support resource.",
            quality: "best",
            points: 30,
            feedback: "Connecting someone to trusted, professional support is a caring, responsible move.",
          },
          {
            key: "B",
            text: "Tell everyone in class so they can all give advice.",
            quality: "harmful",
            points: 0,
            feedback: "Never share someone's private situation without their permission.",
          },
          {
            key: "C",
            text: "Promise you can solve everything yourself.",
            quality: "okay",
            points: 10,
            feedback: "Being a good friend also means knowing when trusted adults or counselors can help.",
          },
        ],
      },
    ],
  },
];
