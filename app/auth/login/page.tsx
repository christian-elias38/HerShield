"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t.common.errorGeneric);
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
        <h1 className="mt-4 font-serif text-3xl text-plum-deep">{t.auth.loginTitle}</h1>
        <p className="mt-1 text-sm text-plum-soft">{t.auth.loginSubtitle}</p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 pr-10 text-sm focus:border-plum focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-plum-soft"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-plum-deep">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-plum" />
              {t.auth.rememberMe}
            </label>
            <Link href="/auth/forgot-password" className="font-semibold text-plum underline">
              {t.auth.forgotPassword}
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-plum py-3 text-sm font-semibold text-cream hover:bg-plum-soft disabled:opacity-50"
          >
            {loading ? t.common.loading : t.auth.signInBtn}
          </button>
        </form>

        <div className="mt-5 space-y-2 border-t border-[#efe6dd] pt-4 text-center text-xs">
          <p className="text-plum-soft">
            {t.auth.noAccount}{" "}
            <Link href="/auth/register" className="font-semibold text-plum underline">
              {t.nav.createAccount}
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
