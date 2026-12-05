import Link from "next/link";
import { allMissionsMap } from "@/lib/missions/all-missions";
import MissionPlayer from "@/components/MissionPlayer";

export default function MissionPage({ params }: { params: { id: string } }) {
  const mission = allMissionsMap[params.id];
  if (!mission)
    return (
      <main className="mx-auto max-w-xl px-5 pt-28 text-center">
        <h1 className="font-serif text-3xl text-plum">This mission is on its way</h1>
        <p className="mt-3">It arrives in the next build. Start with The Group Chat in the meantime.</p>
        <Link href="/missions/group-chat" className="mt-6 inline-block rounded-full bg-plum px-6 py-3 text-cream">Play The Group Chat</Link>
      </main>
    );
  return <MissionPlayer mission={mission} />;
}
