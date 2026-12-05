"use client";

import AppShell from "@/components/AppShell";
import ChooseRespectGame from "@/components/ChooseRespectGame";

export default function ChooseRespectPage() {
  return (
    <AppShell
      title="Choose Respect"
      subtitle="Learn, decide, and prevent harm along an interactive path. Practice gender equality, digital consent, and safe bystander choices—solo or with a friend."
      breadcrumb="Choose Respect"
    >
      <ChooseRespectGame />
    </AppShell>
  );
}
