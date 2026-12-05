"use client";

import AppShell from "@/components/AppShell";
import ChooseRespectGame from "@/components/ChooseRespectGame";
import { useI18n } from "@/lib/i18n";
import { LANDING_RICH_CONTENT } from "@/lib/landing-content";

export default function ChooseRespectPage() {
  const { lang } = useI18n();
  const rich = LANDING_RICH_CONTENT[lang];

  return (
    <AppShell
      title={rich.chooseRespectTitle}
      subtitle={rich.chooseRespectSubtitle}
      breadcrumb={rich.chooseRespectTitle}
    >
      <ChooseRespectGame />
    </AppShell>
  );
}
