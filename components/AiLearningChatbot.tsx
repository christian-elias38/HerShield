"use client";

import { useState, useRef, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import SimpleMarkdown from "@/components/SimpleMarkdown";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  time: string;
  error?: boolean;
}

interface SafetyAnalysis {
  flaggedTitle: string;
  flaggedText: string;
  flaggedTime: string;
  selfHarmLevel: number;
  distressLevel: number;
  harassmentLevel: number;
}

type ModerationAction = "Flag" | "Block";

function formatNow() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function RobotAvatar({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <line x1="32" y1="6" x2="32" y2="16" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="6" r="4.5" fill="#ef4444" />
      <rect x="10" y="28" width="6" height="14" rx="3" fill="#5a2347" />
      <rect x="48" y="28" width="6" height="14" rx="3" fill="#5a2347" />
      <rect x="15" y="16" width="34" height="36" rx="8" fill="#8fa88c" />
      <rect x="15" y="16" width="17" height="36" rx="8" fill="#dfe8dc" opacity="0.55" />
      <circle cx="25" cy="30" r="3.5" fill="#2d1124" />
      <circle cx="39" cy="30" r="3.5" fill="#2d1124" />
      <path d="M23 39 Q32 47 41 39 Z" fill="#2d1124" />
    </svg>
  );
}

const SUGGESTED_QUESTIONS = [
  "What is technology-facilitated GBV?",
  "How can someone safely respond to online harassment?",
  "What is digital coercion?",
  "Explain how Two-Factor Authentication works",
];

export default function AiLearningChatbot({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const { lang, t } = useI18n();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiMode, setAiMode] = useState<"unknown" | "live" | "fallback">("unknown");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selfHarmAction, setSelfHarmAction] = useState<ModerationAction>("Flag");
  const [distressAction, setDistressAction] = useState<ModerationAction>("Flag");
  const [harassmentAction, setHarassmentAction] = useState<ModerationAction>("Flag");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      text: t.ai.subtitle,
      time: formatNow(),
    },
  ]);

  const [analysis, setAnalysis] = useState<SafetyAnalysis>({
    flaggedTitle: "Safety Monitor: Ready",
    flaggedText: "Ask any question to see real-time safety & topic analysis.",
    flaggedTime: formatNow(),
    selfHarmLevel: 5,
    distressLevel: 10,
    harassmentLevel: 8,
  });

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      time: formatNow(),
    };

    const nextHistory = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, lang, history: nextHistory }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || t.common.errorGeneric);
      }

      if (data.mode === "live" || data.mode === "fallback") {
        setAiMode(data.mode);
      }

      if (data.safety) {
        setAnalysis({
          flaggedTitle: data.safety.category || "Safety Monitor",
          flaggedText: trimmed,
          flaggedTime: formatNow(),
          selfHarmLevel: data.safety.selfHarm ?? 5,
          distressLevel: data.safety.distress ?? 10,
          harassmentLevel: data.safety.harassment ?? 8,
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          time: formatNow(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: err instanceof Error ? err.message : t.common.errorGeneric,
          time: formatNow(),
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const copyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onOpen}
        aria-label={t.ai.title}
        className="group fixed bottom-5 right-5 z-40 flex max-w-xs items-center gap-3 rounded-2xl border border-[#dfe8dc] bg-white p-3.5 text-left shadow-lg transition hover:-translate-y-0.5 hover:border-plum/40"
      >
        <div className="shrink-0 rounded-xl bg-sage-soft/50 p-1.5">
          <RobotAvatar className="h-10 w-10" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-plum-deep">{t.ai.title}</p>
          <p className="mt-0.5 line-clamp-1 text-xs text-plum-soft">{t.ai.subtitle}</p>
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-deep/45 p-3 backdrop-blur-sm md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t.ai.title}
        >
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#e5dad0] bg-cream p-4 shadow-2xl md:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[#e5dad0] pb-3">
              <div className="flex items-center gap-3">
                <RobotAvatar className="h-9 w-9" />
                <div>
                  <h2 className="font-serif text-xl text-plum-deep">{t.ai.title}</h2>
                  <p className="text-xs text-plum-soft">{t.ai.privacyNote}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setMessages([{ id: `init-${Date.now()}`, role: "assistant", text: t.ai.subtitle, time: formatNow() }])
                  }
                  className="rounded-full border border-[#d6c9bd] bg-white px-3 py-1.5 text-xs font-medium text-plum-deep hover:bg-cream-deep"
                >
                  {t.ai.clearChat}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-plum px-3.5 py-1.5 text-xs font-semibold text-cream hover:bg-plum-soft"
                >
                  ✕
                </button>
              </div>
            </div>

            {aiMode === "fallback" && (
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
                {t.ai.fallbackBanner}
              </div>
            )}

            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              <div className="flex flex-col rounded-2xl border border-[#e5dad0] bg-white p-4 lg:col-span-8">
                <div className="max-h-72 flex-1 space-y-3 overflow-y-auto pr-1">
                  {messages.map((m) => (
                    <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-2.5 ${
                          m.role === "user"
                            ? "bg-plum text-cream"
                            : m.error
                              ? "border border-red-300 bg-red-50 text-red-900"
                              : "bg-cream text-plum-deep"
                        }`}
                      >
                        <SimpleMarkdown text={m.text} />
                      </div>
                      <div className="mt-1 flex items-center gap-2 px-1 text-[10px] text-plum-soft">
                        <span>{m.time}</span>
                        {m.role === "assistant" && !m.error && (
                          <button
                            type="button"
                            onClick={() => copyMessage(m.id, m.text)}
                            className="underline hover:text-plum"
                          >
                            {copiedId === m.id ? t.ai.copied : t.ai.copy}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="inline-flex items-center gap-2 rounded-2xl bg-cream px-4 py-2 text-xs text-plum-soft">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-plum" />
                      {t.ai.typing}
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendQuestion(q)}
                      className="rounded-full border border-[#e5dad0] bg-cream/60 px-2.5 py-1 text-[11px] font-medium text-plum-deep hover:border-plum"
                    >
                      {q}
                    </button>
                  ))}
                </div>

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
                    placeholder={t.ai.placeholder}
                    className="flex-1 rounded-xl border border-[#d6c9bd] bg-white px-3.5 py-2 text-sm text-plum-deep focus:border-plum focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-plum px-4 py-2 text-sm font-semibold text-cream hover:bg-plum-soft disabled:opacity-50"
                  >
                    {t.ai.send}
                  </button>
                </form>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#e5dad0] bg-white p-4 lg:col-span-4">
                <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-3">
                  <p className="text-xs font-bold text-plum-deep">{analysis.flaggedTitle}</p>
                  <p className="mt-0.5 text-[10px] text-amber-800">{analysis.flaggedTime}</p>
                  <p className="mt-1 line-clamp-3 text-xs text-plum-deep">{analysis.flaggedText}</p>
                </div>

                <div className="space-y-3 pt-1">
                  {[
                    { label: "Self-Harm", val: analysis.selfHarmLevel, act: selfHarmAction, set: setSelfHarmAction },
                    { label: "Mental Distress", val: analysis.distressLevel, act: distressAction, set: setDistressAction },
                    { label: "Harassment & Consent", val: analysis.harassmentLevel, act: harassmentAction, set: setHarassmentAction },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-xs font-semibold text-plum-deep">
                        <span>{item.label}</span>
                        <span>{item.val}%</span>
                      </div>
                      <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-cream-deep">
                        <div className="h-full rounded-full bg-plum transition-all duration-300" style={{ width: `${item.val}%` }} />
                      </div>
                      <div className="mt-1 flex gap-3 text-[11px] text-plum-soft">
                        {(["Flag", "Block"] as const).map((opt) => (
                          <label key={opt} className="flex cursor-pointer items-center gap-1">
                            <input
                              type="radio"
                              checked={item.act === opt}
                              onChange={() => item.set(opt)}
                              className="accent-plum"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
