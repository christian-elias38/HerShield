"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Gamepad2,
  BookOpen,
  UserPlus,
  ShieldCheck,
  Users,
  HeartHandshake,
  ShieldAlert,
  Lock,
  Sparkles,
} from "lucide-react";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";
import AiLearningChatbot from "@/components/AiLearningChatbot";
import { useI18n } from "@/lib/i18n";

export default function LandingPage() {
  const { t } = useI18n();
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />

      {/* Editorial Hero matching Image 1 */}
      <section className="relative overflow-hidden border-b border-[#e6dcd2] bg-gradient-to-br from-[#eef2ea] via-[#dfe7da] to-[#f7f2eb]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, rgba(143,168,140,0.28), transparent 42%), radial-gradient(circle at 85% 22%, rgba(90,35,71,0.12), transparent 48%)",
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          {/* Left Copy & 4 Action Buttons */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5e6b5b]">
              {t.landing.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] text-plum-deep sm:text-5xl lg:text-[3.4rem]">
              {t.landing.heroTitleLine1}
              <br />
              {t.landing.heroTitleLine2Pre} <span className="text-plum">{t.landing.heroTitleLine2Accent}</span>
              <br />
              {t.landing.heroTitleLine3Pre} <span className="text-plum">{t.landing.heroTitleLine3Accent}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4f434a] sm:text-lg">
              {t.landing.heroSubtitle}
            </p>

            {/* 4 Functional Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream shadow-md transition hover:bg-plum-soft"
              >
                <span>{t.landing.exploreBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/game"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4c8bc] bg-white/90 px-4 py-2.5 text-sm font-semibold text-plum-deep shadow-sm transition hover:bg-white"
              >
                <Gamepad2 className="h-4 w-4 text-plum" />
                <span>{t.landing.enterCityBtn}</span>
              </Link>
              <Link
                href="/digital-safety"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4c8bc] bg-white/90 px-4 py-2.5 text-sm font-semibold text-plum-deep shadow-sm transition hover:bg-white"
              >
                <BookOpen className="h-4 w-4 text-plum" />
                <span>{t.landing.safetyBtn}</span>
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4c8bc] bg-white/90 px-4 py-2.5 text-sm font-semibold text-plum-deep shadow-sm transition hover:bg-white"
              >
                <UserPlus className="h-4 w-4 text-plum" />
                <span>{t.landing.createAccountBtn}</span>
              </Link>
            </div>
          </div>

          {/* Right Editorial Artwork */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-[#dfe7da] shadow-[0_20px_50px_rgba(45,17,36,0.12)]">
              <img
                src="/images/hero-portrait.jpg"
                alt="Editorial portrait symbolizing dignity, safety, and mutual support"
                className="h-[340px] w-full object-cover object-center sm:h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About HerShield Strip matching Image 1 */}
      <section className="border-b border-[#e8dfd5] bg-[#f8f3ec] px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="font-serif text-3xl text-plum-deep">
              {t.landing.aboutTitlePre} <span className="text-plum">{t.brand}</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">
              {t.landing.aboutBody}
            </p>
            <Link
              href="/prevention-cycle"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 text-xs font-semibold text-cream hover:bg-plum-soft"
            >
              <span>{t.landing.learnMore}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-6">
            {[
              { icon: ShieldAlert, label: "Recognize Harmful Behaviors", href: "/prevention-cycle" },
              { icon: BookOpen, label: "Learn Consent & Digital Rights", href: "/resources" },
              { icon: Gamepad2, label: "Play Educational Scenarios", href: "/missions" },
              { icon: Users, label: "Become an Active Ally", href: "/ally-mode" },
              { icon: HeartHandshake, label: "Access Support & Resources", href: "/resources" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center rounded-2xl border border-[#e8dfd5] bg-white/90 p-3.5 text-center transition hover:-translate-y-0.5 hover:border-plum/40 hover:shadow-sm"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="mt-2.5 text-xs font-medium leading-snug text-plum-deep">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="rounded-3xl border border-[#d8e2d3] bg-gradient-to-br from-[#e7ede3] to-[#f4f7f1] p-6 text-center shadow-sm lg:col-span-3">
            <p className="font-serif text-lg italic leading-relaxed text-plum-deep">
              &ldquo;{t.landing.quote}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Explore Learning Paths — Your Learning Journey */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c6674]">
              {t.landing.pathsEyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl text-plum-deep">
              {t.landing.pathsTitlePre} <span className="text-plum">{t.landing.pathsTitleAccent}</span>
            </h2>
            <p className="mt-2 text-sm text-[#5e4a56]">
              {t.landing.pathsSubtitle}
            </p>
            <Link
              href="/missions"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#d4c8bc] bg-white px-4 py-2 text-xs font-semibold text-plum-deep hover:bg-cream"
            >
              <span>{t.landing.explorePaths}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {/* Path 1: Choose Respect */}
            <Link
              href="/choose-respect"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#f3e8ff] via-[#f7e2d9] to-[#f8f1e7]">
                <Sparkles className="h-10 w-10 text-plum" />
              </div>
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">Choose Respect</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">Interactive path board game.</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>

            {/* Path 2: HerShield City */}
            <Link
              href="/game"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <img src="/images/city-plaza.jpg" alt="HerShield City" className="h-32 w-full object-cover" />
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">{t.nav.game}</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">Explore a safe 3D digital world.</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>

            {/* Path 3: Digital Safety */}
            <Link
              href="/digital-safety"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#dfe8dc] to-[#eef4ec]">
                <Lock className="h-10 w-10 text-sage-deep" />
              </div>
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">{t.nav.digitalSafety}</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">Protect your privacy online.</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>

            {/* Path 4: Ally Mode */}
            <Link
              href="/ally-mode"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#fde8df] to-[#f8f1e7]">
                <ShieldCheck className="h-10 w-10 text-clay" />
              </div>
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">{t.nav.allyMode}</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">Stand up and support others.</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <WebAppFooter />

      <AiLearningChatbot open={chatOpen} onOpen={() => setChatOpen(true)} onClose={() => setChatOpen(false)} />
    </div>
  );
}
