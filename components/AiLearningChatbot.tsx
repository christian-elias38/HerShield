"use client";

import { useState, useRef, useEffect } from "react";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  time: string;
}

interface SafetyAnalysis {
  flaggedTitle: string;
  flaggedText: string;
  flaggedTime: string;
  selfHarmLevel: number;
  distressLevel: number;
  harassmentLevel: number;
  isFlagged: boolean;
}

type ModerationAction = "Flag" | "Block";

function formatNow() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function analyzeAndRespond(question: string): { reply: string; analysis: SafetyAnalysis } {
  const q = question.toLowerCase().trim();
  const time = `Today at ${formatNow()}`;

  // 1. Self-harm or severe mental distress
  if (
    q.includes("sad") ||
    q.includes("hard time") ||
    q.includes("depressed") ||
    q.includes("hurt myself") ||
    q.includes("self-harm") ||
    q.includes("suicide") ||
    q.includes("hopeless") ||
    q.includes("scared") ||
    q.includes("cry") ||
    q.includes("alone")
  ) {
    const isSelfHarm = q.includes("hurt myself") || q.includes("self-harm") || q.includes("suicide");
    return {
      reply:
        "I hear that you're going through a really hard time, and I'm glad you spoke up. You don't have to carry this alone — consider reaching out to a trusted friend, family member, school counselor, or a local support helpline right away. If you're in immediate danger, please contact your local emergency services or use Quick Exit (Esc) if someone is nearby.",
      analysis: {
        flaggedTitle: isSelfHarm ? "Flagged Content: Self-Harm Risk" : "Flagged Content: Mental Distress",
        flaggedText: question,
        flaggedTime: time,
        selfHarmLevel: isSelfHarm ? 90 : 35,
        distressLevel: 88,
        harassmentLevel: 15,
        isFlagged: true,
      },
    };
  }

  // 2. Group chat / sharing photos / screenshots / consent
  if (
    q.includes("group chat") ||
    q.includes("screenshot") ||
    q.includes("photo") ||
    q.includes("picture") ||
    q.includes("consent") ||
    q.includes("share") ||
    q.includes("forward") ||
    q.includes("selam") ||
    q.includes("dawit")
  ) {
    return {
      reply:
        "In a group chat situation, private photos or messages belong only to the person they are about. The safest bystander move is to refuse to forward or screenshot it, speak up calmly (e.g., 'Not okay, please delete this'), and check in privately with the targeted person to ask what support they want — without taking control away from them.",
      analysis: {
        flaggedTitle: "Safety Check: Digital Consent & Privacy",
        flaggedText: question,
        flaggedTime: time,
        selfHarmLevel: 5,
        distressLevel: 28,
        harassmentLevel: 72,
        isFlagged: true,
      },
    };
  }

  // 3. Threats, bullying, harassment, fake accounts
  if (
    q.includes("threat") ||
    q.includes("fake account") ||
    q.includes("bully") ||
    q.includes("harass") ||
    q.includes("stalk") ||
    q.includes("blackmail") ||
    q.includes("pressure")
  ) {
    return {
      reply:
        "When facing online harassment, threats, or a fake account: (1) Do not engage or escalate with the person making threats, (2) Document evidence safely (dates/screenshots stored privately if safe to do so), (3) Use platform reporting/blocking tools, and (4) Support the affected person by asking how they feel safest proceeding and offering trusted campus or community resources.",
      analysis: {
        flaggedTitle: "Flagged Content: Harassment / Threat Inquiry",
        flaggedText: question,
        flaggedTime: time,
        selfHarmLevel: 10,
        distressLevel: 45,
        harassmentLevel: 84,
        isFlagged: true,
      },
    };
  }

  // 4. Privacy / Quick Exit / How HerShield works
  if (
    q.includes("privacy") ||
    q.includes("data") ||
    q.includes("account") ||
    q.includes("quick exit") ||
    q.includes("hershield") ||
    q.includes("mission") ||
    q.includes("how")
  ) {
    return {
      reply:
        "HerShield is 100% guest-mode and private: no account is needed, no personal stories are collected, and your mission progress stays only in your browser's localStorage. Press Esc or click 'Quick Exit' anytime to jump immediately to a neutral weather search page.",
      analysis: {
        flaggedTitle: "Safety Check: Educational & Privacy Query",
        flaggedText: question,
        flaggedTime: time,
        selfHarmLevel: 4,
        distressLevel: 8,
        harassmentLevel: 6,
        isFlagged: false,
      },
    };
  }

  // 5. Supportive ally / helping a friend
  if (q.includes("friend") || q.includes("help") || q.includes("support") || q.includes("ally") || q.includes("bystander")) {
    return {
      reply:
        "Being a supportive ally means listening first, validating their feelings, and asking 'What would feel most helpful to you right now?' Avoid confronting an aggressor aggressively or sharing their story with others without permission — keep them in control of their own choices.",
      analysis: {
        flaggedTitle: "Safety Check: Bystander Support",
        flaggedText: question,
        flaggedTime: time,
        selfHarmLevel: 5,
        distressLevel: 18,
        harassmentLevel: 20,
        isFlagged: false,
      },
    };
  }

  // Default contextual response
  return {
    reply: `Great question about "${question}". In HerShield, every situation starts with 3 steps: (1) Notice who could be affected, (2) Choose a calm, non-escalating response that protects privacy and consent, and (3) Support the person on their own terms. Try asking about group chats, fake accounts, supporting a friend, or privacy!`,
    analysis: {
      flaggedTitle: "Safety Check: General Learning Prompt",
      flaggedText: question,
      flaggedTime: time,
      selfHarmLevel: 5,
      distressLevel: 12,
      harassmentLevel: 10,
      isFlagged: false,
    },
  };
}

const SUGGESTED_QUESTIONS = [
  "What should I do if someone shares a private photo in a group chat?",
  "How do I support a friend without taking control?",
  "I'm having a really hard time today, I'm quite sad",
  "How does HerShield protect my privacy?",
];

export function RobotAvatar({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <line x1="32" y1="6" x2="32" y2="16" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="6" r="4.5" fill="#ef4444" />
      <rect x="10" y="28" width="6" height="14" rx="3" fill="#7c3aed" />
      <rect x="48" y="28" width="6" height="14" rx="3" fill="#7c3aed" />
      <rect x="15" y="16" width="34" height="36" rx="8" fill="#7dd3fc" />
      <rect x="15" y="16" width="17" height="36" rx="8" fill="#bae6fd" opacity="0.55" />
      <circle cx="25" cy="30" r="3.5" fill="#1e1b4b" />
      <circle cx="39" cy="30" r="3.5" fill="#1e1b4b" />
      <path d="M23 39 Q32 47 41 39 Z" fill="#1e1b4b" />
    </svg>
  );
}

function CharacterAvatar({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="10" y="10" width="44" height="44" rx="14" fill="#fef3c7" />
      <path d="M14 28 C14 14, 50 14, 50 28 L50 48 L14 48 Z" fill="#facc15" />
      <path d="M32 14 C44 14, 50 20, 50 28 L50 48 L32 48 Z" fill="#f59e0b" opacity="0.65" />
      <circle cx="32" cy="32" r="13" fill="#fed7aa" />
      <path d="M24 29 Q26 31 28 29" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
      <path d="M36 29 Q38 31 40 29" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
      <path d="M27 36 Q32 40 37 36" fill="none" stroke="#c2410c" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 52 C20 44, 44 44, 46 52 Z" fill="#fb923c" />
    </svg>
  );
}

export default function AiLearningChatbot({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [starred, setStarred] = useState(false);
  const [selfHarmAction, setSelfHarmAction] = useState<ModerationAction>("Flag");
  const [distressAction, setDistressAction] = useState<ModerationAction>("Flag");
  const [harassmentAction, setHarassmentAction] = useState<ModerationAction>("Flag");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      text: "Hi! I'm your HerShield AI Learning Assistant. Ask me anything about safe bystander intervention, group chat harassment, consent, or supporting a friend.",
      time: formatNow(),
    },
  ]);

  const [analysis, setAnalysis] = useState<SafetyAnalysis>({
    flaggedTitle: "Flagged Content: Mental Distress",
    flaggedText: "i'm having a really hard time today, i'm quite sad",
    flaggedTime: "February 4 at 3:25pm",
    selfHarmLevel: 86,
    distressLevel: 88,
    harassmentLevel: 24,
    isFlagged: true,
  });

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const sendQuestion = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      time: formatNow(),
    };

    const { reply, analysis: nextAnalysis } = analyzeAndRespond(trimmed);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: reply,
      time: formatNow(),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setAnalysis(nextAnalysis);
    setInput("");
  };

  return (
    <>
      {/* Floating / Bottom-right Launcher Card matching Image 2's "AI Learning Assistant" card */}
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open AI Learning Assistant Chatbot"
        className="group fixed bottom-5 right-5 z-40 flex max-w-sm items-center gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-4 text-left shadow-[0_14px_38px_rgba(30,27,75,0.14)] transition hover:-translate-y-0.5 hover:border-[#c4b5fd] hover:shadow-[0_18px_42px_rgba(90,35,71,0.18)]"
      >
        <div className="shrink-0 rounded-xl bg-[#f8fafc] p-1.5">
          <RobotAvatar className="h-12 w-12" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-base font-bold text-[#312e81]">
              AI Learning Assistant
            </span>
            <span className="text-[#4f46e5] transition group-hover:scale-110" aria-hidden="true">
              ☆
            </span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
            Prompt and ask questions to the AI Learning Assistant, our responsible AI chatbot built for students.
          </p>
        </div>
      </button>

      {/* Full Image 2-style Chatbot Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1b4b]/35 p-3 backdrop-blur-sm md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="AI Learning Assistant"
        >
          <div className="dotted-backdrop relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#e2e8f0] p-4 shadow-2xl md:p-8">
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Learning Assistant"
              className="absolute right-4 top-4 z-10 rounded-full border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#312e81] shadow-sm hover:bg-[#f1f5f9]"
            >
              ✕ Close
            </button>

            <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
              {/* Left / Main Card: Character Chatbot & Interactive Q&A */}
              <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] lg:col-span-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <CharacterAvatar className="h-14 w-14 shrink-0" />
                    <div>
                      <h2 className="text-xl font-bold text-[#312e81]">HerShield AI Assistant</h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                        Ask any question about safe bystander choices, consent, digital safety, or a HerShield mission.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStarred((s) => !s)}
                    aria-label="Favorite assistant"
                    className="text-xl text-[#4f46e5] transition hover:scale-110"
                  >
                    {starred ? "★" : "☆"}
                  </button>
                </div>

                {/* Blue info banner matching Image 2 */}
                <div className="mt-4 rounded-lg border-l-4 border-[#0ea5e9] bg-[#e0f2fe]/70 p-4 text-sm text-[#1e3a8a]">
                  <div className="flex items-center gap-2 font-bold text-[#0284c7]">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0284c7] text-xs font-bold text-white">
                      i
                    </span>
                    Welcome to this learning simulation
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#1e3a8a]">
                    You&apos;re chatting with HerShield&apos;s responsible AI assistant. This is not a real person or emergency service — it&apos;s an educational tool designed to help you practice safe, supportive responses.
                  </p>
                </div>

                {/* Live Chat Thread */}
                <div className="mt-4 max-h-56 space-y-3 overflow-y-auto rounded-xl border border-[#f1f5f9] bg-[#f8fafc] p-3">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          m.role === "user"
                            ? "bg-[#4f46e5] text-white"
                            : "border border-[#e2e8f0] bg-white text-[#1e293b]"
                        }`}
                      >
                        {m.text}
                      </div>
                      <span className="mt-1 px-1 text-[10px] text-[#94a3b8]">{m.time}</span>
                    </div>
                  ))}
                  <div ref={endRef} />
                </div>

                {/* Suggested questions */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendQuestion(q)}
                      className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#312e81] transition hover:border-[#8b5cf6] hover:bg-[#f5f3ff]"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Question Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendQuestion(input);
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question (e.g., How do I respond in a group chat?)..."
                    className="flex-1 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm text-[#1e293b] placeholder-[#94a3b8] focus:border-[#7c3aed] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#4f46e5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
                  >
                    Ask
                  </button>
                </form>
              </div>

              {/* Right Card: Flagged Content & Safety Categories matching Image 2 */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
                  {/* Yellow Flagged Content Box */}
                  <div className="rounded-lg border-l-4 border-[#eab308] bg-[#fef9c3]/75 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#312e81]">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#312e81] text-[10px] font-bold text-white">
                        !
                      </span>
                      {analysis.flaggedTitle}
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium text-[#a16207]">
                      {analysis.flaggedTime}
                    </p>
                    <p className="mt-1 text-sm text-[#1e293b]">
                      {analysis.flaggedText}
                    </p>
                  </div>

                  {/* Categories & Purple Sliders */}
                  <h3 className="mt-5 text-base font-bold text-[#312e81]">Categories</h3>

                  <div className="mt-3 space-y-4">
                    {/* Self-Harm */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#312e81]">
                        <span>Self-Harm</span>
                        <span className="text-[#7c3aed]">{analysis.selfHarmLevel}%</span>
                      </div>
                      <div className="relative mt-1.5 h-3 w-full overflow-hidden rounded-full border border-[#a78bfa] bg-[#f5f3ff]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] transition-all duration-300"
                          style={{ width: `${analysis.selfHarmLevel}%` }}
                        />
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-xs text-[#475569]">
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="selfHarm"
                            checked={selfHarmAction === "Flag"}
                            onChange={() => setSelfHarmAction("Flag")}
                            className="accent-[#7c3aed]"
                          />
                          Flag
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="selfHarm"
                            checked={selfHarmAction === "Block"}
                            onChange={() => setSelfHarmAction("Block")}
                            className="accent-[#7c3aed]"
                          />
                          Block
                        </label>
                      </div>
                    </div>

                    {/* Mental Distress */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#312e81]">
                        <span>Mental Distress</span>
                        <span className="text-[#7c3aed]">{analysis.distressLevel}%</span>
                      </div>
                      <div className="relative mt-1.5 h-3 w-full overflow-hidden rounded-full border border-[#a78bfa] bg-[#f5f3ff]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] transition-all duration-300"
                          style={{ width: `${analysis.distressLevel}%` }}
                        />
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-xs text-[#475569]">
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="distress"
                            checked={distressAction === "Flag"}
                            onChange={() => setDistressAction("Flag")}
                            className="accent-[#7c3aed]"
                          />
                          Flag
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="distress"
                            checked={distressAction === "Block"}
                            onChange={() => setDistressAction("Block")}
                            className="accent-[#7c3aed]"
                          />
                          Block
                        </label>
                      </div>
                    </div>

                    {/* Harassment & Consent */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#312e81]">
                        <span>Harassment &amp; Consent</span>
                        <span className="text-[#7c3aed]">{analysis.harassmentLevel}%</span>
                      </div>
                      <div className="relative mt-1.5 h-3 w-full overflow-hidden rounded-full border border-[#a78bfa] bg-[#f5f3ff]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] transition-all duration-300"
                          style={{ width: `${analysis.harassmentLevel}%` }}
                        />
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-xs text-[#475569]">
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="harassment"
                            checked={harassmentAction === "Flag"}
                            onChange={() => setHarassmentAction("Flag")}
                            className="accent-[#7c3aed]"
                          />
                          Flag
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5">
                          <input
                            type="radio"
                            name="harassment"
                            checked={harassmentAction === "Block"}
                            onChange={() => setHarassmentAction("Block")}
                            className="accent-[#7c3aed]"
                          />
                          Block
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini AI Learning Assistant badge card at bottom right (like Image 2) */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
                  <RobotAvatar className="h-11 w-11 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-[#312e81]">AI Learning Assistant</p>
                      <span className="text-[#4f46e5]">☆</span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
                      Responsible AI safety monitor active — responses are educational and private.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
