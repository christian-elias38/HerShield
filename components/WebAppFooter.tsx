"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export default function WebAppFooter() {
  const { t } = useI18n();

  return (
    <footer className="mt-16">
      {/* Dark Plum Editorial Callout Banner matching Image 1 */}
      <div className="bg-gradient-to-r from-[#4b1a39] via-[#5a2347] to-[#2d1124] px-5 py-10 text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">A Safer Community Starts With You.</h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <p className="max-w-xs text-sm text-cream/85">
              Learn. Prevent. Support. Together for a GBV-Free Society.
            </p>
            <Link
              href="/missions"
              className="rounded-full bg-cream px-6 py-3 text-sm font-semibold text-plum-deep shadow-md transition hover:bg-white"
            >
              Get Started →
            </Link>
          </div>
        </div>
      </div>

      {/* Privacy & Hackathon Info */}
      <div className="border-t border-[#e8dfd5] bg-[#f8f3ec] px-5 py-6 text-xs leading-relaxed text-[#5e4a56]">
        <div className="mx-auto flex max-w-7xl flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <p><strong className="text-plum-deep">{t.landing.privacyFooter}</strong></p>
          <p>{t.landing.eduFooter}</p>
        </div>
      </div>
    </footer>
  );
}
