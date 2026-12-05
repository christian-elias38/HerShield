"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import ScrollReveal from "@/components/ScrollReveal";
import { useI18n } from "@/lib/i18n";

const CHECKUP_QUESTIONS = [
  {
    id: "passwords",
    category: "Password Security",
    question: "Do you use unique, strong passwords (12+ characters) for each important account?",
    recommendation: "Use a unique passphrase for every account so one leaked password cannot compromise your email or social media.",
  },
  {
    id: "twofa",
    category: "Two-Factor Authentication",
    question: "Is Two-Factor Authentication (2FA) enabled on your email and primary social accounts?",
    recommendation: "Enable 2FA (preferably an authenticator app or security key) on your email and social accounts to block unauthorized logins.",
  },
  {
    id: "social",
    category: "Social Media Privacy",
    question: "Have you reviewed who can see your posts, friend lists, and tag you in photos?",
    recommendation: "Set friend/follower lists and personal posts to private, and enable tag review before photos appear on your profile.",
  },
  {
    id: "location",
    category: "Location Sharing",
    question: "Is live location sharing turned off except when you intentionally share it with someone you trust?",
    recommendation: "Turn off background location access for apps that don't need it and disable permanent live location sharing.",
  },
  {
    id: "accounts",
    category: "Account Security",
    question: "Do you regularly check 'Active Sessions / Logged-in Devices' and keep recovery emails up to date?",
    recommendation: "Check your account security settings for unfamiliar logged-in devices and remove any you do not recognize.",
  },
  {
    id: "consent",
    category: "Digital Consent",
    question: "Do you avoid sharing passwords or private photos with partners or friends, even under pressure?",
    recommendation: "Healthy relationships respect privacy. Never feel pressured to hand over passwords or private content.",
  },
  {
    id: "device",
    category: "Device Safety",
    question: "Does your phone or laptop require a PIN, biometric lock, or password to unlock?",
    recommendation: "Always set an automatic screen lock with a strong PIN or biometric lock, and keep your OS updated.",
  },
];

export default function DigitalSafetyPage() {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<Record<string, "yes" | "no">>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const score = CHECKUP_QUESTIONS.filter((q) => answers[q.id] === "yes").length;
  const recommendations = CHECKUP_QUESTIONS.filter((q) => answers[q.id] !== "yes");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "safety_checkup",
        score,
        maxScore: CHECKUP_QUESTIONS.length,
        answers,
        recommendations: recommendations.map((r) => r.category),
      }),
    }).catch(() => {});
  };

  return (
    <AppShell
      title={t.nav.digitalSafety}
      subtitle={t.pages.safetySubtitle}
      breadcrumb={t.nav.digitalSafety}
    >
      <ScrollReveal variant="up" className="mb-6">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">{t.nav.digitalSafety}</p>
            <h2 className="mt-1 font-serif text-2xl text-plum-deep">Stop Online Violence &amp; Protect Your Accounts</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">
              {t.pages.safetySubtitle}
            </p>
          </div>
          <div className="md:col-span-4">
            <img
              src="/images/stop-violence.jpg"
              alt="Stop the Violence, Protect Women"
              className="h-44 w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </ScrollReveal>

      <form onSubmit={handleSubmit} className="space-y-4">
        {CHECKUP_QUESTIONS.map((q, idx) => (
          <div key={q.id} className="rounded-3xl border border-[#e9dfd5] bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">
              {idx + 1}. {q.category}
            </p>
            <p className="mt-1 font-serif text-lg text-plum-deep">{q.question}</p>
            <div className="mt-3 flex gap-3">
              {(["yes", "no"] as const).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
                  className={`rounded-full px-5 py-1.5 text-xs font-semibold transition ${
                    answers[q.id] === val
                      ? "bg-plum text-cream"
                      : "border border-[#d6c9bd] bg-cream/40 text-plum-deep hover:border-plum"
                  }`}
                >
                  {val === "yes" ? "Yes, I do this" : "Not yet / Unsure"}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="flex items-center justify-between rounded-3xl border border-[#e9dfd5] bg-white p-5">
          <p className="text-xs text-plum-soft">
            Answered {answeredCount} of {CHECKUP_QUESTIONS.length} questions
          </p>
          <button
            type="submit"
            disabled={answeredCount < CHECKUP_QUESTIONS.length}
            className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream hover:bg-plum-soft disabled:opacity-50"
          >
            View My Safety Recommendations
          </button>
        </div>
      </form>

      {submitted && (
        <section className="mt-6 rounded-3xl border border-sage-deep/30 bg-sage-soft p-6">
          <h2 className="font-serif text-2xl text-plum-deep">
            Your Readiness Score: {score} / {CHECKUP_QUESTIONS.length}
          </h2>
          {recommendations.length === 0 ? (
            <p className="mt-2 text-sm text-plum-deep">
              Strong habits across all 7 areas! Keep reviewing your privacy settings regularly.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {recommendations.map((r) => (
                <li key={r.id} className="rounded-2xl bg-white p-4 text-sm text-plum-deep">
                  <strong>{r.category}:</strong> {r.recommendation}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </AppShell>
  );
}
