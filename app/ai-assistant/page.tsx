"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check, RotateCcw, Send, Plus } from "lucide-react";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";
import SimpleMarkdown from "@/components/SimpleMarkdown";
import { useI18n } from "@/lib/i18n";

interface Msg {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
}

const PROMPTS = [
  "What is consent?",
  "How to stay safe online?",
  "What is technology-facilitated GBV?",
  "How can I support a friend experiencing online harassment?",
  "Explain how Two-Factor Authentication works",
  "I feel unsafe...",
];

export default function AiAssistantPage() {
  const { lang, t } = useI18n();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"unknown" | "live" | "fallback">("unknown");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastFailed, setLastFailed] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;

    const userMsg: Msg = { id: `u-${Date.now()}`, role: "user", content: text };
    const nextHistory = [...messages, userMsg]
      .filter((m) => !m.error)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLastFailed(null);
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang, history: nextHistory }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t.common.errorGeneric);

      if (data.mode === "live" || data.mode === "fallback") {
        setMode(data.mode);
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setLastFailed(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: err instanceof Error ? err.message : t.common.errorGeneric,
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />

      {/* Editorial Split Hero matching Image 2 */}
      <section className="border-b border-[#e8dfd5] bg-gradient-to-br from-[#eef2ea] via-[#e2e9dd] to-[#f8f3ec] px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
              {t.pages.aiEyebrow}
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-tight text-plum-deep sm:text-5xl">
              {t.pages.aiTitlePre} <span className="text-plum">{t.pages.aiTitleAccent}</span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5e4a56]">
              {t.ai.subtitle}
            </p>
            <button
              type="button"
              onClick={() => inputRef.current?.focus()}
              className="mt-6 rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream shadow-sm hover:bg-plum-soft"
            >
              {t.pages.chatWithAi} →
            </button>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/60 shadow-md">
              <img
                src="/images/ai-robot.jpg"
                alt="Friendly HerShield AI Assistant"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="absolute right-4 top-4 rounded-2xl border border-[#e6dcd2] bg-white/95 px-4 py-2.5 text-xs font-semibold text-plum-deep shadow-md">
                {t.pages.howCanIHelp}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <div className="space-y-4">
          {mode === "fallback" && (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
              {t.ai.fallbackBanner}
            </div>
          )}
          {mode === "live" && (
            <div className="rounded-2xl border border-sage-deep/30 bg-sage-soft p-3.5 text-xs text-plum-deep">
              {t.ai.liveBanner}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-plum-soft">{t.ai.privacyNote}</p>
            <button
              type="button"
              onClick={() => setMessages([])}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d6c9bd] bg-white px-3.5 py-1.5 text-xs font-semibold text-plum-deep hover:bg-cream"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.ai.newChat}
            </button>
          </div>

          <div className="flex min-h-[420px] flex-col rounded-3xl border border-[#e6dcd2] bg-white p-5 shadow-sm">
            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {messages.length === 0 && (
                <div className="py-6 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-plum-soft">Try asking:</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {PROMPTS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => sendMessage(p)}
                        className="rounded-full border border-[#e5dad0] bg-[#f8f3ec] px-4 py-2 text-xs font-medium text-plum-deep hover:border-plum hover:bg-white"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      m.role === "user"
                        ? "bg-plum text-cream"
                        : m.error
                          ? "border border-red-300 bg-red-50 text-red-900"
                          : "bg-[#f8f3ec] text-plum-deep"
                    }`}
                  >
                    <SimpleMarkdown text={m.content} />
                  </div>
                  {m.role === "assistant" && (
                    <div className="mt-1 flex items-center gap-3 px-1 text-[11px] text-plum-soft">
                      {!m.error && (
                        <button
                          type="button"
                          onClick={() => copyText(m.id, m.content)}
                          className="inline-flex items-center gap-1 hover:text-plum"
                        >
                          {copiedId === m.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          {copiedId === m.id ? t.ai.copied : t.ai.copy}
                        </button>
                      )}
                      {m.error && lastFailed && (
                        <button
                          type="button"
                          onClick={() => sendMessage(lastFailed)}
                          className="inline-flex items-center gap-1 font-semibold text-plum underline"
                        >
                          <RotateCcw className="h-3 w-3" />
                          {t.ai.retry}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="inline-flex items-center gap-2 rounded-2xl bg-[#f8f3ec] px-4 py-2.5 text-xs text-plum-soft">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-plum" />
                  {t.ai.typing}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="mt-4 flex gap-2 border-t border-[#efe6dd] pt-4"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.ai.placeholder}
                className="flex-1 rounded-2xl border border-[#d6c9bd] bg-[#faf6f2] px-4 py-3 text-sm focus:border-plum focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-2xl bg-plum px-5 py-3 text-sm font-semibold text-cream hover:bg-plum-soft disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                <span>{t.ai.send}</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <WebAppFooter />
    </div>
  );
}
