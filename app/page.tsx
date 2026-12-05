"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
  Bot,
  Globe,
  EyeOff,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";
import AiLearningChatbot from "@/components/AiLearningChatbot";
import ScrollReveal from "@/components/ScrollReveal";
import { useI18n } from "@/lib/i18n";
import { LANDING_RICH_CONTENT } from "@/lib/landing-content";

export default function LandingPage() {
  const { lang, t } = useI18n();
  const rich = LANDING_RICH_CONTENT[lang];
  const [chatOpen, setChatOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrollY(Math.min(120, window.scrollY * 0.14));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pillarIcons = [ShieldAlert, BookOpen, Gamepad2, Users, HeartHandshake];

  return (
    <div className="min-h-screen bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />

      {/* 1. Editorial Hero with Animated Opening Headline */}
      <section className="relative overflow-hidden border-b border-[#e6dcd2] bg-gradient-to-br from-[#eef2ea] via-[#dfe7da] to-[#f7f2eb]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, rgba(143,168,140,0.28), transparent 42%), radial-gradient(circle at 85% 22%, rgba(90,35,71,0.12), transparent 48%)",
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <p className="hero-line-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#5e6b5b]">
              {t.landing.eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] text-plum-deep sm:text-5xl lg:text-[3.4rem]">
              <span className="hero-line-1 block">{t.landing.heroTitleLine1}</span>
              <span className="hero-line-2 block">
                {t.landing.heroTitleLine2Pre}{" "}
                <span className="text-plum">{t.landing.heroTitleLine2Accent}</span>
              </span>
              <span className="hero-line-3 block">
                {t.landing.heroTitleLine3Pre}{" "}
                <span className="text-plum">{t.landing.heroTitleLine3Accent}</span>
              </span>
            </h1>

            <div className="hero-sub-reveal">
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
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal variant="right" delay={100}>
              <div
                style={{ transform: `translateY(${scrollY * -0.25}px)` }}
                className="relative overflow-hidden rounded-3xl border border-white/60 bg-[#dfe7da] shadow-[0_20px_50px_rgba(45,17,36,0.16)] transition-transform duration-150 ease-out"
              >
                <img
                  src="/images/equal-hero.jpg"
                  alt="Community standing together holding EQUAL signs for gender equality and dignity"
                  className="h-[360px] w-full object-cover object-top sm:h-[430px]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Expanded About HerShield Section (Larger space & richer info + Community Hands image) */}
      <section className="border-b border-[#e8dfd5] bg-[#f8f3ec] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <ScrollReveal variant="left" delay={120} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#e6dcd2] bg-[#241c18] shadow-xl">
                <img
                  src="/images/community-hands.jpg"
                  alt="Protective hands holding a connected global community"
                  className="h-80 w-full object-cover sm:h-96"
                />
                <div className="bg-gradient-to-r from-[#2d1124] to-[#4d1c3c] p-5 text-center text-cream">
                  <p className="font-serif text-base italic leading-relaxed">
                    &ldquo;{t.landing.quote}&rdquo;
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
                {t.tagline}
              </p>
              <h2 className="mt-2 font-serif text-4xl text-plum-deep sm:text-5xl">
                {t.landing.aboutTitlePre} <span className="text-plum">{t.brand}</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4f434a] sm:text-lg">
                {t.landing.aboutBody}
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5e4a56]">
                {rich.aboutExtended.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <ul className="mt-5 space-y-2 text-sm font-medium text-plum-deep">
                {rich.aboutHighlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sage-deep" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/prevention-cycle"
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream hover:bg-plum-soft"
                >
                  <span>{t.landing.learnMore}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4c8bc] bg-white px-5 py-2.5 text-sm font-semibold text-plum-deep hover:bg-cream"
                >
                  <span>{t.nav.resources}</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="up" delay={140} className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {rich.aboutPillars.map((item, idx) => {
              const Icon = pillarIcons[idx] ?? ShieldAlert;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center rounded-2xl border border-[#e8dfd5] bg-white/95 p-4 text-center transition hover:-translate-y-1 hover:border-plum/40 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="mt-3 text-xs font-semibold leading-snug text-plum-deep">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 3. What HerShield Does — Deep Dive + Stop Violence Poster Interlude */}
      <section className="border-b border-[#e8dfd5] bg-white px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
                {rich.whatEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-plum-deep sm:text-4xl">
                {t.landing.whyTitle}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#5e4a56]">
                {t.landing.whyBody}
              </p>
            </ScrollReveal>
            <ScrollReveal variant="right" delay={100} className="lg:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-[#e6dcd2] shadow-md">
                <img
                  src="/images/stop-violence.jpg"
                  alt="Stop the Violence, Protect Women awareness artwork"
                  className="h-56 w-full object-cover object-center"
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {rich.whatCards.map((card, idx) => {
              const Icon = idx === 0 ? ShieldAlert : idx === 1 ? Users : Bot;
              const badgeCls =
                idx === 0 ? "bg-plum text-cream" : idx === 1 ? "bg-sage-deep text-cream" : "bg-clay text-cream";
              return (
                <ScrollReveal key={card.title} variant="up" delay={idx * 80}>
                  <div className="h-full rounded-3xl border border-[#e6dcd2] bg-[#f8f3ec] p-6">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${badgeCls}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-serif text-2xl text-plum-deep">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">{card.desc}</p>
                    <ul className="mt-4 space-y-2 text-xs text-plum-deep">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-sage-deep" /> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. How HerShield Works — 4-Step Flow */}
      <section className="border-b border-[#e8dfd5] bg-gradient-to-br from-[#eef2ea] via-[#f4f6f0] to-[#f8f3ec] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal variant="up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
              {rich.howEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-plum-deep sm:text-4xl">
              {rich.howTitle}
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rich.howSteps.map((item, idx) => (
              <ScrollReveal key={item.step} variant="up" delay={idx * 90}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-[#e2dcd4] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-plum/40 hover:shadow-md"
                >
                  <div>
                    <span className="font-serif text-3xl font-semibold text-plum/70">{item.step}</span>
                    <h3 className="mt-3 font-serif text-xl text-plum-deep">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">{item.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-plum group-hover:underline">
                    {rich.exploreLabel} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Explore Learning Paths — Your Learning Journey */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-3">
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
          </ScrollReveal>

          <ScrollReveal variant="up" delay={140} className="grid gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            <Link
              href="/choose-respect"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#f3e8ff] via-[#f7e2d9] to-[#f8f1e7]">
                <Sparkles className="h-10 w-10 text-plum" />
              </div>
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">{rich.pathCards.chooseRespectTitle}</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">{rich.pathCards.chooseRespectDesc}</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>

            <Link
              href="/game"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <img src="/images/city-plaza.jpg" alt="HerShield City" className="h-32 w-full object-cover" />
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">{t.nav.game}</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">{rich.pathCards.cityDesc}</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>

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
                  <p className="mt-0.5 text-xs text-[#5e4a56]">{rich.pathCards.safetyDesc}</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>

            <Link
              href="/ally-mode"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6dcd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <img src="/images/gender-hands.jpg" alt="Ally Mode Gender Equality" className="h-32 w-full object-cover" />
              <div className="flex items-end justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg text-plum-deep">{t.nav.allyMode}</h3>
                  <p className="mt-0.5 text-xs text-[#5e4a56]">{rich.pathCards.allyDesc}</p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5dad0] text-xs text-plum group-hover:bg-plum group-hover:text-cream">
                  →
                </span>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Privacy, Safety & Multilingual Pillars */}
      <section className="border-y border-[#e8dfd5] bg-white px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal variant="up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
              {rich.privacyEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-plum-deep">
              {rich.privacyTitle}
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {rich.privacyCards.map((card, idx) => {
              const Icon = idx === 0 ? EyeOff : idx === 1 ? ShieldCheck : Globe;
              const cls = idx === 0 ? "text-plum" : idx === 1 ? "text-sage-deep" : "text-clay";
              return (
                <ScrollReveal key={card.title} variant="up" delay={idx * 80}>
                  <div className="h-full rounded-3xl border border-[#e6dcd2] bg-[#f8f3ec] p-6">
                    <Icon className={`h-6 w-6 ${cls}`} />
                    <h3 className="mt-3 font-serif text-xl text-plum-deep">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">{card.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Interactive FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <ScrollReveal variant="up">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
            {rich.faqEyebrow}
          </p>
          <h2 className="mt-2 text-center font-serif text-3xl text-plum-deep">
            {rich.faqTitle}
          </h2>
        </ScrollReveal>

        <div className="mt-8 space-y-3">
          {rich.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <ScrollReveal key={item.q} variant="up" delay={idx * 60}>
                <div className="overflow-hidden rounded-2xl border border-[#e6dcd2] bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-lg text-plum-deep"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-plum transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#efe6dd] px-5 py-4 text-sm leading-relaxed text-[#5e4a56]">
                      {item.a}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <WebAppFooter />

      <AiLearningChatbot open={chatOpen} onOpen={() => setChatOpen(true)} onClose={() => setChatOpen(false)} />
    </div>
  );
}
