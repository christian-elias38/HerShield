"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { LANGUAGE_LABELS, Lang } from "@/lib/translations";

export default function SettingsPage() {
  const { lang, setLang, t } = useI18n();

  return (
    <AppShell
      title={t.nav.settings}
      subtitle="Configure language, privacy controls, and quick-exit safety preferences."
      breadcrumb={t.nav.settings}
    >
      <div className="grid gap-6 md:grid-cols-2">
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
