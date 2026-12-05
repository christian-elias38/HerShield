"use client";

import Link from "next/link";
import { ShieldCheck, Award, Compass, HeartHandshake } from "lucide-react";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";
import HerShieldCityGame from "@/components/HerShieldCityGame";
import { useI18n } from "@/lib/i18n";

export default function GamePage() {
  const { t } = useI18n();

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />

      {/* Editorial Split Hero matching Image 2 */}
      <section className="border-b border-[#e8dfd5] bg-gradient-to-br from-[#eef2ea] via-[#e2e9dd] to-[#f8f3ec] px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
              PLAY &amp; LEARN
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-tight text-plum-deep sm:text-5xl">
              Explore <span className="text-plum">{t.nav.game}</span>
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#5e4a56]">
              Step into an interactive world where you learn, make safe choices, and help create a safer community.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#city-viewport"
                className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream shadow-sm hover:bg-plum-soft"
              >
                Enter the City →
              </a>
              <Link
                href="/game/missions"
                className="rounded-full border border-[#d4c8bc] bg-white px-5 py-2.5 text-sm font-semibold text-plum-deep hover:bg-cream"
              >
                City Missions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-white/70 shadow-md">
              <img
                src="/images/city-plaza.jpg"
                alt="HerShield City sunlit Ethiopian-inspired plaza"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
          </div>
        </div>

        {/* 4-pillar strip matching Image 2 */}
        <div className="mx-auto mt-8 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, label: "Make Safe Choices" },
            { icon: Award, label: "Earn Learning Points" },
            { icon: Compass, label: "Explore 5 City Landmarks" },
            { icon: HeartHandshake, label: "Be an Active Ally" },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="flex items-center gap-3 rounded-2xl border border-[#e6dcd2] bg-white/90 px-4 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-plum-deep">{p.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <main id="city-viewport" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <HerShieldCityGame />
      </main>

      <WebAppFooter />
    </div>
  );
}
