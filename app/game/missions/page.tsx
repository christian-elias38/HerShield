"use client";

import Link from "next/link";
import AppShell from "@/components/AppShell";
import { allMissionsList } from "@/lib/missions/all-missions";
import { useI18n } from "@/lib/i18n";

export default function GameMissionsPage() {
  const { t } = useI18n();

  return (
    <AppShell
      title="HerShield City Missions"
      subtitle="Launch any story mission directly or explore them inside the 3D city."
      breadcrumb="Game Missions"
    >
      <div className="mb-5">
        <Link href="/game" className="rounded-full bg-plum px-5 py-2 text-xs font-semibold text-cream">
          ← Back to 3D {t.nav.game}
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {allMissionsList.map((m) => (
          <div key={m.id} className="rounded-3xl border border-[#e9dfd5] bg-white p-6">
            <p className="text-xs font-semibold text-sage-deep">{m.location}</p>
            <h2 className="mt-1 font-serif text-2xl text-plum-deep">{m.title}</h2>
            <p className="mt-2 text-sm text-[#5e4a56]">{m.intro}</p>
            <Link
              href={`/missions/${m.id}`}
              className="mt-5 inline-block rounded-full bg-plum px-5 py-2 text-xs font-semibold text-cream hover:bg-plum-soft"
            >
              {t.common.playNow}
            </Link>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
