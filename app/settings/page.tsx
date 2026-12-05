"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import AppShell from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { LANGUAGE_LABELS, Lang } from "@/lib/translations";
import { useTheme } from "@/lib/theme";

export default function SettingsPage() {
  const { lang, setLang, t } = useI18n();
  const { theme, setTheme } = useTheme();

  return (
    <AppShell
      title={t.nav.settings}
      subtitle="Configure language, appearance, privacy controls, and quick-exit safety preferences."
      breadcrumb={t.nav.settings}
    >
      <div className="grid gap-6 md:grid-cols-3">
        <section className="rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl text-plum-deep">{t.auth.languagePref}</h2>
          <p className="mt-1 text-xs text-plum-soft">
            Applies across the entire interface and sets the default response language for the AI Assistant.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(Object.keys(LANGUAGE_LABELS) as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  lang === code
                    ? "bg-plum text-cream"
                    : "border border-[#d6c9bd] bg-cream/40 text-plum-deep hover:border-plum"
                }`}
              >
                {LANGUAGE_LABELS[code].native}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl text-plum-deep">{t.theme.appearance}</h2>
          <p className="mt-1 text-xs text-plum-soft">
            Switch between warm cream light mode and deep plum dark mode across every page.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                theme === "light"
                  ? "bg-plum text-cream"
                  : "border border-[#d6c9bd] bg-cream/40 text-plum-deep hover:border-plum"
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              <span>{t.theme.light}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                theme === "dark"
                  ? "bg-plum text-cream"
                  : "border border-[#d6c9bd] bg-cream/40 text-plum-deep hover:border-plum"
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>{t.theme.dark}</span>
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl text-plum-deep">Privacy &amp; Quick Exit</h2>
          <p className="mt-2 text-xs leading-relaxed text-[#5e4a56]">
            {t.quickExitNote}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#5e4a56]">
            {t.landing.privacyFooter}
          </p>
          <div className="mt-4">
            <Link href="/profile" className="text-xs font-semibold text-plum underline">
              Go to Account &amp; Security Settings →
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
