"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Globe, Menu, ShieldAlert, X, User, LogOut, Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { LANGUAGE_LABELS, Lang } from "@/lib/translations";
import { useTheme } from "@/lib/theme";
import ScrollProgressBar from "@/components/ScrollProgressBar";

interface HeaderUser {
  id: string;
  fullName: string;
  email: string;
  language: Lang;
}

export default function WebAppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState<HeaderUser | null>(null);
  const [openMenu, setOpenMenu] = useState<"learn" | "play" | "resources" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) setUser(d.user);
      })
      .catch(() => {});
  }, []);

  const quickExit = () => {
    window.location.replace("https://www.google.com/search?q=weather");
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-40 border-b border-[#e8dfd5]/80 bg-[#f8f3ec]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Left: Shield Emblem + Serif Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-plum text-cream shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M12 2L4 5.5v6c0 5.2 3.4 9.9 8 11.5 4.6-1.6 8-6.3 8-11.5v-6L12 2zm0 4.2a2.8 2.8 0 110 5.6 2.8 2.8 0 010-5.6zm0 11.6c-2.2 0-4.1-1.1-5.2-2.8.1-1.7 3.5-2.7 5.2-2.7s5.1 1 5.2 2.7c-1.1 1.7-3 2.8-5.2 2.8z" />
            </svg>
          </span>
          <span className="font-serif text-2xl font-semibold tracking-tight text-plum-deep">
            {t.brand}
          </span>
        </Link>

        {/* Center: Clean Horizontal Web App Nav */}
        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Main navigation">
          <Link
            href="/"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              pathname === "/"
                ? "bg-plum text-cream shadow-sm"
                : "text-plum-deep hover:bg-white/80"
            }`}
          >
            {t.nav.home}
          </Link>

          {/* Learn Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("learn")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "learn" ? null : "learn")}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                isActive("/prevention-cycle") || isActive("/digital-safety") || isActive("/ally-mode") || isActive("/ai-assistant")
                  ? "bg-plum text-cream"
                  : "text-plum-deep hover:bg-white/80"
              }`}
            >
              <span>{t.nav.learn}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-75" />
            </button>
            {openMenu === "learn" && (
              <div className="absolute left-0 top-full w-56 pt-1.5">
                <div className="rounded-2xl border border-[#e6dcd2] bg-white p-2 shadow-xl">
                  <Link href="/prevention-cycle" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.preventionCycle}
                  </Link>
                  <Link href="/digital-safety" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.digitalSafety}
                  </Link>
                  <Link href="/ally-mode" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.allyMode}
                  </Link>
                  <Link href="/ai-assistant" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.aiAssistant}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Play / Missions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("play")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "play" ? null : "play")}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                isActive("/missions") || isActive("/game") || isActive("/choose-respect")
                  ? "bg-plum text-cream"
                  : "text-plum-deep hover:bg-white/80"
              }`}
            >
              <span>{t.nav.missions}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-75" />
            </button>
            {openMenu === "play" && (
              <div className="absolute left-0 top-full w-56 pt-1.5">
                <div className="rounded-2xl border border-[#e6dcd2] bg-white p-2 shadow-xl">
                  <Link href="/choose-respect" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm font-semibold text-plum hover:bg-cream">
                    Choose Respect (Board Game)
                  </Link>
                  <Link href="/missions" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.allMissions}
                  </Link>
                  <Link href="/game" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.game} (3D)
                  </Link>
                  <Link href="/game/missions" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.cityMissions}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("resources")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "resources" ? null : "resources")}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                isActive("/resources") || isActive("/analytics")
                  ? "bg-plum text-cream"
                  : "text-plum-deep hover:bg-white/80"
              }`}
            >
              <span>{t.nav.resources}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-75" />
            </button>
            {openMenu === "resources" && (
              <div className="absolute left-0 top-full w-56 pt-1.5">
                <div className="rounded-2xl border border-[#e6dcd2] bg-white p-2 shadow-xl">
                  <Link href="/resources" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.supportGuides}
                  </Link>
                  <Link href="/analytics" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.analytics}
                  </Link>
                  <Link href="/dashboard" onClick={() => setOpenMenu(null)} className="block rounded-xl px-3 py-2 text-sm text-plum-deep hover:bg-cream">
                    {t.nav.progress}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/dashboard"
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              isActive("/dashboard")
                ? "bg-plum text-cream"
                : "text-plum-deep hover:bg-white/80"
            }`}
          >
            {t.nav.progress}
          </Link>
        </nav>

        {/* Right: Language + Quick Exit + Log In / Sign Up or Profile */}
        <div className="flex items-center gap-2">
          <label className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd4c8] bg-white/80 px-3 py-1.5 text-xs font-medium text-plum-deep">
            <Globe className="h-3.5 w-3.5 text-plum" />
            <select
              value={lang}
              onChange={(e) => {
                const next = e.target.value as Lang;
                setLang(next);
                if (user) {
                  fetch("/api/auth/profile", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ language: next }),
                  }).catch(() => {});
                }
              }}
              aria-label="Select language"
              className="bg-transparent font-medium focus:outline-none"
            >
              {(Object.keys(LANGUAGE_LABELS) as Lang[]).map((code) => (
                <option key={code} value={code}>
                  {code.toUpperCase()} — {LANGUAGE_LABELS[code].native}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.theme.toggleLabel}
            title={t.theme.toggleLabel}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd4c8] bg-white/80 px-2.5 py-1.5 text-xs font-medium text-plum-deep hover:bg-white"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5 text-peach" /> : <Moon className="h-3.5 w-3.5 text-plum" />}
            <span className="hidden xl:inline">{theme === "dark" ? t.theme.light : t.theme.dark}</span>
          </button>

          <button
            type="button"
            onClick={quickExit}
            title={t.quickExit}
            className="hidden items-center gap-1 rounded-full border border-[#dfd4c8] bg-white px-3 py-1.5 text-xs font-semibold text-plum hover:bg-cream sm:inline-flex"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Esc</span>
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#dfd4c8] bg-white px-3.5 py-1.5 text-xs font-semibold text-plum-deep hover:bg-cream"
              >
                <User className="h-3.5 w-3.5 text-plum" />
                <span>{user.fullName.split(" ")[0]}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                aria-label={t.nav.signOut}
                className="rounded-full border border-[#dfd4c8] bg-white p-1.5 text-plum-soft hover:text-plum"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/auth/login"
                className="rounded-full border border-[#cbbcb0] bg-white/80 px-4 py-1.5 text-xs font-semibold text-plum-deep hover:bg-white"
              >
                {t.nav.signIn}
              </Link>
              <Link
                href="/auth/register"
                className="rounded-full bg-plum px-4 py-1.5 text-xs font-semibold text-cream shadow-sm hover:bg-plum-soft"
              >
                {t.nav.createAccount}
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-xl border border-[#dfd4c8] bg-white p-2 text-plum-deep lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e8dfd5] bg-white px-4 py-4 lg:hidden">
          <div className="grid gap-1.5 text-sm font-medium">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.home}</Link>
            <Link href="/choose-respect" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 font-semibold text-plum hover:bg-cream">Choose Respect</Link>
            <Link href="/missions" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.missions}</Link>
            <Link href="/game" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.game}</Link>
            <Link href="/prevention-cycle" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.preventionCycle}</Link>
            <Link href="/digital-safety" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.digitalSafety}</Link>
            <Link href="/ally-mode" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.allyMode}</Link>
            <Link href="/ai-assistant" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.aiAssistant}</Link>
            <Link href="/resources" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.resources}</Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">Progress &amp; Analytics</Link>
            <Link href="/profile" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 hover:bg-cream">{t.nav.profile}</Link>
            <div className="mt-2 flex gap-2 border-t border-[#efe6dd] pt-3">
              {user ? (
                <button type="button" onClick={handleLogout} className="w-full rounded-full border border-plum py-2 text-xs font-semibold text-plum">
                  {t.nav.signOut}
                </button>
              ) : (
                <>
                  <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="flex-1 rounded-full border border-plum py-2 text-center text-xs font-semibold text-plum">
                    {t.nav.signIn}
                  </Link>
                  <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="flex-1 rounded-full bg-plum py-2 text-center text-xs font-semibold text-cream">
                    {t.nav.createAccount}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
