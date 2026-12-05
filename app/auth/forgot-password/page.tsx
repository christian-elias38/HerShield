"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export default function ForgotPasswordPage() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<"request" | "reset" | "done">("request");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || t.common.errorGeneric);
    setMessage(data.message);
    if (data.demoResetToken) setToken(data.demoResetToken);
    setStep("reset");
  };

  const submitReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password: newPassword }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || t.common.errorGeneric);
    setMessage(data.message);
    setStep("done");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f1e7] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#e6dcd2] bg-white p-8 shadow-sm">
        <Link href="/auth/login" className="text-xs font-semibold text-plum underline">← {t.nav.signIn}</Link>
        <h1 className="mt-4 font-serif text-3xl text-plum-deep">{t.auth.forgotPassword}</h1>

        {message && <div className="mt-4 rounded-xl bg-sage-soft p-3 text-xs text-plum-deep">{message}</div>}
        {error && <div className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-900">{error}</div>}

        {step === "request" && (
          <form onSubmit={requestReset} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-plum-deep">{t.auth.email}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 text-sm"
              />
            </div>
            <button type="submit" className="w-full rounded-full bg-plum py-3 text-sm font-semibold text-cream">
              Request Reset Token
            </button>
          </form>
        )}

        {step === "reset" && (
          <form onSubmit={submitReset} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-plum-deep">Reset Token</label>
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-plum-deep">New Password (min 8 chars)</label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2.5 text-sm"
              />
            </div>
            <button type="submit" className="w-full rounded-full bg-plum py-3 text-sm font-semibold text-cream">
              Update Password
            </button>
          </form>
        )}

        {step === "done" && (
          <Link href="/auth/login" className="mt-6 block w-full rounded-full bg-plum py-3 text-center text-sm font-semibold text-cream">
            {t.auth.signInBtn}
          </Link>
        )}
      </div>
    </main>
  );
}
