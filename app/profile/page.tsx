"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { LANGUAGE_LABELS, Lang } from "@/lib/translations";

interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  language: Lang;
}

export default function ProfilePage() {
  const router = useRouter();
  const { setLang, t } = useI18n();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [language, setLanguage] = useState<Lang>("en");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setUser(d.user);
          setFullName(d.user.fullName);
          setLanguage(d.user.language);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    const res = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, language }),
    });
    const data = await res.json();
    if (!res.ok) return setErr(data.error || t.common.errorGeneric);
    setUser(data.user);
    setLang(language);
    setMsg(t.common.saved);
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    const res = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "password", currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) return setErr(data.error || t.common.errorGeneric);
    setCurrentPassword("");
    setNewPassword("");
    setMsg(data.message);
  };

  const deleteAccount = async () => {
    if (!confirm("Are you sure you want to permanently delete your account and all learning records?")) return;
    const res = await fetch("/api/auth/profile", { method: "DELETE" });
    if (res.ok) {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <AppShell title={t.nav.profile} subtitle="Manage your account details, language preference, and security." breadcrumb={t.nav.profile}>
      {loading ? (
        <div className="rounded-3xl bg-white p-8 text-sm text-plum-soft">{t.common.loading}</div>
      ) : !user ? (
        <div className="rounded-3xl border border-[#e9dfd5] bg-white p-8 text-center">
          <h2 className="font-serif text-2xl text-plum-deep">You are currently in Guest Mode</h2>
          <p className="mt-2 text-sm text-plum-soft">
            Sign in or create an account to manage your profile, sync progress, and save preferences.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link href="/auth/login" className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream">
              {t.nav.signIn}
            </Link>
            <Link href="/auth/register" className="rounded-full border border-plum px-6 py-2.5 text-sm font-semibold text-plum">
              {t.nav.createAccount}
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {msg && <div className="rounded-2xl bg-sage-soft p-3 text-xs font-semibold text-plum-deep lg:col-span-2">{msg}</div>}
          {err && <div className="rounded-2xl bg-red-50 p-3 text-xs font-semibold text-red-900 lg:col-span-2">{err}</div>}

          <form onSubmit={saveProfile} className="space-y-4 rounded-3xl border border-[#e9dfd5] bg-white p-6">
            <h2 className="font-serif text-xl text-plum-deep">Account Details</h2>
            <div>
              <label className="block text-xs font-semibold text-plum-deep">{t.auth.fullName}</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-plum-deep">{t.auth.email}</label>
              <input type="email" disabled value={user.email} className="mt-1 w-full rounded-xl border border-[#e9dfd5] bg-cream/50 px-3.5 py-2 text-sm text-plum-soft" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-plum-deep">{t.auth.languagePref}</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Lang)}
                className="mt-1 w-full rounded-xl border border-[#d6c9bd] bg-white px-3.5 py-2 text-sm"
              >
                {(Object.keys(LANGUAGE_LABELS) as Lang[]).map((code) => (
                  <option key={code} value={code}>{LANGUAGE_LABELS[code].native}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream">
              {t.common.save}
            </button>
          </form>

          <div className="space-y-6">
            <form onSubmit={changePassword} className="space-y-4 rounded-3xl border border-[#e9dfd5] bg-white p-6">
              <h2 className="font-serif text-xl text-plum-deep">Change Password</h2>
              <div>
                <label className="block text-xs font-semibold text-plum-deep">Current password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-plum-deep">New password (min 8 chars)</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#d6c9bd] px-3.5 py-2 text-sm"
                />
              </div>
              <button type="submit" className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream">
                Update Password
              </button>
            </form>

            <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
              <h2 className="font-serif text-lg text-red-900">Delete Account</h2>
              <p className="mt-1 text-xs text-red-800">
                Permanently deletes your account and all associated learning records from SQLite.
              </p>
              <button
                type="button"
                onClick={deleteAccount}
                className="mt-4 rounded-full bg-red-700 px-5 py-2 text-xs font-semibold text-white hover:bg-red-800"
              >
                Delete My Account
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
