import { Mission } from "../engine/types";

export const groupChat: Mission = {
  id: "group-chat",
  title: "The Group Chat",
  location: "University Campus",
  objective: "Understand online harassment, peer pressure and responsible digital citizenship.",
  intro:
    "You are walking through the campus courtyard when your phone buzzes. In a class group chat, some boys are mocking a classmate, Selam, and passing around jokes about her. Everyone is watching to see who reacts. All characters are fictional.",
  nodes: [
    {
      id: "react",
      prompt: "The messages keep coming. How do you respond in the chat?",
      chat: [
        { from: "Dawit", text: "Did you see what Selam wore today? 😂" },
        { from: "Yonas", text: "Screenshot it and send it to the other group, everyone will laugh" },
        { from: "Dawit", text: "Come on, you're not going to be boring about it, are you?" },
      ],
      choices: [
        {
          id: "join", text: "Join in with a joke so the others don't turn on you.", quality: "harmful",
          outcome: "The jokes get bolder. Screenshots spread to other chats, and Selam soon hears about it from someone else.",
          affected: "Selam, who is humiliated in front of people she knows. Also you, because your messages become part of the record.",
          risks: "Harassment grows when people join in. Group pile-ons can lead to isolation, anxiety and fear of coming to campus.",
          saferAlternative: "Peer pressure is real, but you can step out without a fight: \"Not funny. Leave her out of it.\"",
          objective: "Peer pressure does not remove responsibility for what you send.",
          scores: { empathy: 0, nonEscalation: 0, digital: 0, accountability: 0, safeSupport: 0 },
        },
        {
          id: "ignore", text: "Mute the chat and say nothing.", quality: "okay",
          outcome: "You avoid the argument, but nothing changes. The messages keep going and the group reads your silence as agreement.",
          affected: "Selam, who gets no sign that anyone is on her side.",
          risks: "Silence can make harassment feel normal. The content may keep spreading.",
          saferAlternative: "You can still act without a public argument, for example by reporting the messages or checking in with Selam privately.",
          objective: "Staying silent is a choice. Small, safe actions help.",
          scores: { empathy: 1, nonEscalation: 3, digital: 1, accountability: 1, safeSupport: 0 },
        },
        {
          id: "challenge", text: "Reply calmly: \"That's not okay. Please stop sharing this about Selam.\"", quality: "best",
          outcome: "A couple of people go quiet. Dawit rolls his eyes, but Yonas drops the screenshot idea. A classmate reacts with a thumbs up to your message.",
          affected: "Selam, because the pile-on slows down. The other boys, who see that someone is willing to disagree.",
          risks: "You may get teased. Keep it short and calm, and do not insult anyone. Arguing can make things worse.",
          objective: "A calm challenge shows others the behavior is not accepted.",
          scores: { empathy: 2, nonEscalation: 3, digital: 2, accountability: 3, safeSupport: 1 },
        },
        {
          id: "report", text: "Challenge the messages briefly, then screenshot them for yourself and report them to the university's reporting channel.", quality: "best",
          outcome: "You keep a private record for the report only and do not forward it. The group is told to stop, and Selam can decide what she wants to do next.",
          affected: "Selam, who gains a safer route to support. The group, who now face accountability.",
          risks: "Evidence should only go to the people handling the report. Sharing it around, even to \"prove a point\", spreads the harm.",
          objective: "Reporting through appropriate channels is a safe way to support someone.",
          scores: { empathy: 2, nonEscalation: 2, digital: 3, accountability: 3, safeSupport: 3 },
        },
      ],
    },
    {
      id: "followup",
      prompt: "Later, you see Selam alone near the library. How do you follow up?",
      choices: [
        {
          id: "confront", text: "Tell her you'll go and confront Dawit and Yonas for her.", quality: "harmful",
          outcome: "Selam looks worried. She did not ask for that and fears it will make things worse for her.",
          affected: "Selam, who loses control over what happens next, and could face retaliation.",
          risks: "Confrontations can escalate and put people in danger. Acting for someone without asking takes away their say.",
          saferAlternative: "Ask what she wants first. She may prefer reporting, space, or just company.",
          objective: "Respect the affected person's choices and avoid escalation.",
          scores: { empathy: 1, nonEscalation: 0, safeSupport: 0, consent: 0 },
        },
        {
          id: "forward", text: "Show her the screenshots so she can see everything that was said.", quality: "harmful",
          outcome: "Selam is upset to see the content again. You have now shared it one more time without asking her.",
          affected: "Selam, who may feel exposed and not in control.",
          risks: "Repeating harmful content causes more distress. Ask before sharing anything about her.",
          saferAlternative: "Tell her you saw it, that it's not okay, and offer to share details only if she asks.",
          objective: "Do not redistribute harmful content, even with good intentions.",
          scores: { empathy: 1, digital: 0, consent: 0, safeSupport: 1 },
        },
        {
          id: "ask", text: "Say: \"I saw the chat and it wasn't okay. It's not your fault. Is there anything you'd like from me?\"", quality: "best",
          outcome: "Selam relaxes a little. She says she would like to report it but is not sure how. You offer to sit with her while she finds the reporting page.",
          affected: "Selam, who gets to choose her own next step with someone supportive.",
          risks: "She may not want to talk right now. Accept that and let her know she can come back to you.",
          objective: "Listen, avoid blame, ask what support she wants, and respect her agency.",
          scores: { empathy: 3, consent: 3, safeSupport: 3, nonEscalation: 3, accountability: 2 },
        },
        {
          id: "nothing", text: "Look away. It's probably awkward for her if you bring it up.", quality: "okay",
          outcome: "You avoid an awkward moment. Selam walks past without anyone mentioning it.",
          affected: "Selam, who may feel alone.",
          risks: "She may wonder whether anyone saw or cares.",
          saferAlternative: "A short, private message works: \"Thinking of you. I'm here if you need anything.\"",
          objective: "Small kind gestures can matter more than you expect.",
          scores: { empathy: 1, nonEscalation: 3, accountability: 0 },
        },
      ],
    },
  ],
  nextMissionByWeakSkill: {
    digital: { id: "fake-account", title: "The Fake Account" },
    consent: { id: "the-threat", title: "The Threat" },
    accountability: { id: "peer-pressure", title: "The Peer Pressure Challenge" },
    nonEscalation: { id: "peer-pressure", title: "The Peer Pressure Challenge" },
    empathy: { id: "supportive-ally", title: "The Supportive Ally" },
    safeSupport: { id: "supportive-ally", title: "The Supportive Ally" },
  },
};

export const missions: Record<string, Mission> = { [groupChat.id]: groupChat };
