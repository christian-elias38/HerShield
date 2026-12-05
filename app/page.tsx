import Link from "next/link";

const missionList = [
  { id: "group-chat", title: "The Group Chat", where: "University Campus", live: true },
  { id: "fake-account", title: "The Fake Account", where: "Digital Community Center", live: false },
  { id: "the-threat", title: "The Threat", where: "University Campus", live: false },
  { id: "peer-pressure", title: "The Peer Pressure Challenge", where: "Community Cafe", live: false },
  { id: "supportive-ally", title: "The Supportive Ally", where: "Public Park", live: false },
];

const cycle = ["Notice harmful behavior", "Pause and think about who is affected", "Choose a safe response", "Support without taking control", "Reflect and try again"];

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-28 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="font-serif text-5xl leading-tight text-plum md:text-6xl">Play the change. Stop the harm. Protect each other.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            HerShield is a game where you practice the choices that prevent gender-based violence: speaking up safely, respecting consent, and supporting people on their terms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/missions/group-chat" className="rounded-full bg-plum px-7 py-3 font-medium text-cream hover:bg-plum-soft">Play HerShield City</Link>
            <Link href="#missions" className="rounded-full border-2 border-plum px-7 py-3 font-medium text-plum hover:bg-plum hover:text-cream">See the missions</Link>
          </div>
        </div>
        <div className="rounded-card bg-plum p-6 text-cream shadow-lg" aria-label="Preview of mission dialogue">
          <p className="text-sm text-peach">Group chat, fictional</p>
          <p className="mt-3 rounded-2xl bg-white/10 px-4 py-2 text-sm">Dawit: Screenshot it and send it around, everyone will laugh</p>
          <p className="mt-2 rounded-2xl bg-sage/90 px-4 py-2 text-sm text-plum-deep">You: Not okay. Please stop sharing this about Selam.</p>
          <p className="mt-4 text-sm">Every decision shows who is affected, the risks, and a safer option.</p>
        </div>
      </section>

      <section className="bg-cream-deep py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-serif text-3xl text-plum">Why a game</h2>
          <p className="mt-3 max-w-2xl leading-relaxed">
            Reading about harm rarely changes what we do when a friend is pressuring us in a chat. Practicing the moment does. Missions put you in realistic, nonviolent situations and show the consequences of each choice, then let you try again.
          </p>
        </div>
      </section>

      <section id="missions" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl text-plum">Missions</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {missionList.map((m) => (
            <Link key={m.id} href={`/missions/${m.id}`}
              className={`rounded-card p-6 ${m.live ? "bg-plum text-cream" : "bg-white"}`}>
              <p className="font-serif text-xl">{m.title}</p>
              <p className={`mt-1 text-sm ${m.live ? "text-peach" : "text-sage-deep"}`}>{m.where}</p>
              <p className="mt-4 text-sm">{m.live ? "Play now" : "Coming soon"}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sage-soft py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-serif text-3xl text-plum">The prevention cycle</h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-5">
            {cycle.map((c, i) => (
              <li key={c} className="rounded-2xl bg-white p-4 text-sm"><span className="font-serif text-lg text-plum">{i + 1}.</span> {c}</li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm leading-relaxed">
        <p><strong>Your privacy:</strong> No account needed. Progress is saved only in your browser. We never ask you to share personal experiences, and there are no public leaderboards.</p>
        <p className="mt-2 text-plum-soft">HerShield is educational and not emergency or professional support. All scenarios and characters are fictional. Built for the BRUH-ENAT Women's Tech Innovation Hackathon 2026.</p>
      </footer>
    </main>
  );
}
