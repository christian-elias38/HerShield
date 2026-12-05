"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { LANGUAGE_LABELS, Lang } from "@/lib/translations";

function getPasswordStrength(pw: string): { label: string; pct: number; color: string } {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;

  if (score <= 1) return { label: "Weak", pct: 25, color: "bg-red-500" };
  if (score === 2) return { label: "Fair", pct: 50, color: "bg-amber-500" };
  if (score === 3) return { label: "Good", pct: 75, color: "bg-sage-deep" };
  return { label: "Strong", pct: 100, color: "bg-plum" };
}

export default function RegisterPage() {
  const router = useRouter();
  const { lang, setLang, t } = useI18n();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [prefLang, setPrefLang] = useState<Lang>(lang);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          password,
          confirmPassword,
          language: prefLang,
          acceptedTerms,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t.common.errorGeneric);
      setLang(prefLang);
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f1e7] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#e6dcd2] bg-white p-8 shadow-sm">
        <Link href="/" className="text-xs font-semibold text-plum underline">← {t.brand}</Link>
        <h1 className="mt-4 font-serif text-3xl text-plum-deep">{t.auth.registerTitle}</h1>
        <p className="mt-1 text-sm text-plum-soft">{t.auth.registerSubtitle}</p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-plum-deep">{t.auth.fullName}</label>
            <input
              type="text"
              required
              minLength={2}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 text-sm focus:border-plum focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-plum-deep">{t.auth.email}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 text-sm focus:border-plum focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-plum-deep">{t.auth.password}</label>
            <div className="relative mt-1">
              <input
                type={showPw ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 pr-10 text-sm focus:border-plum focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-plum-soft"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {password.length > 0 && (
              <div className="mt-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream-deep">
                  <div className={`h-full transition-all ${strength.color}`} style={{ width: `${strength.pct}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-plum-soft">Strength: {strength.label}</p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-plum-deep">{t.auth.confirmPassword}</label>
            <input
              type={showPw ? "text" : "password"}
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 text-sm focus:border-plum focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-plum-deep">{t.auth.languagePref}</label>
            <select
              value={prefLang}
              onChange={(e) => setPrefLang(e.target.value as Lang)}
              className="mt-1 w-full rounded-xl border border-[#d6c9bd] bg-white px-3.5 py-2.5 text-sm focus:border-plum focus:outline-none"
            >
              {(Object.keys(LANGUAGE_LABELS) as Lang[]).map((code) => (
                <option key={code} value={code}>
                  {LANGUAGE_LABELS[code].native} ({LANGUAGE_LABELS[code].name})
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-plum-deep">
            <input
              type="checkbox"
              required
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 accent-plum"
            />
            <span>{t.auth.termsLabel}</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-plum py-3 text-sm font-semibold text-cream hover:bg-plum-soft disabled:opacity-50"
          >
            {loading ? t.common.loading : t.auth.registerBtn}
          </button>
        </form>

        <div className="mt-5 space-y-2 border-t border-[#efe6dd] pt-4 text-center text-xs">
          <p className="text-plum-soft">
            {t.auth.haveAccount}{" "}
            <Link href="/auth/login" className="font-semibold text-plum underline">
              {t.nav.signIn}
            </Link>
          </p>
          <Link href="/dashboard" className="inline-block font-semibold text-sage-deep underline">
            {t.auth.continueGuest} →
          </Link>
        </div>
      </div>
    </main>
  );
}
