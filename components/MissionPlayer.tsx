"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Mission, Attempt } from "@/lib/engine/types";
import { buildDebrief, findChoice, saveProgress } from "@/lib/engine/consequence";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";

const tone = {
  best: { label: "Safe and supportive", cls: "bg-sage-soft border-sage-deep" },
  okay: { label: "Safe, but there is more you can do", cls: "bg-cream-deep border-clay" },
  harmful: { label: "This could cause harm", cls: "bg-peach/30 border-clay" },
} as const;

export default function MissionPlayer({ mission }: { mission: Mission }) {
  const [phase, setPhase] = useState<"intro" | "play" | "debrief">("intro");
  const [nodeIdx, setNodeIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [final, setFinal] = useState<Record<string, string>>({});
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  const node = mission.nodes[nodeIdx];
  const choice = picked ? findChoice(mission, node.id, picked) : null;
  const debrief = useMemo(
    () => (phase === "debrief" ? buildDebrief(mission, final, attempts) : null),
    [phase, mission, final, attempts]
  );

  const pick = (id: string) => {
    setPicked(id);
    setAttempts((a) => [...a, { nodeId: node.id, choiceId: id }]);
  };
  const next = () => {
    const f = { ...final, [node.id]: picked! };
    setFinal(f);
    setPicked(null);
    if (nodeIdx + 1 < mission.nodes.length) return setNodeIdx(nodeIdx + 1);
    const d = buildDebrief(mission, f, attempts);
    saveProgress(mission.id, d.points, d.skills);
    const totalEarned = d.skills.reduce((sum, s) => sum + s.earned, 0);
    const totalPossible = d.skills.reduce((sum, s) => sum + s.possible, 0);
    const accuracy = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 100;
    fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "mission",
        missionId: mission.id,
        points: d.points,
        accuracy,
        choices: f,
        skills: d.skills,
      }),
    }).catch(() => {});
    setPhase("debrief");
  };
  const restart = () => { setPhase("intro"); setNodeIdx(0); setPicked(null); setFinal({}); setAttempts([]); };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-16 pt-10">
      <Link href="/missions" className="text-sm text-plum-soft underline">← Back to Missions</Link>
      <h1 className="mt-4 font-serif text-4xl text-plum">{mission.title}</h1>
      <p className="mt-1 text-sage-deep">{mission.location}</p>

      {phase === "intro" && (
        <section className="mt-8 rounded-card bg-white p-8 shadow-sm">
          <p className="leading-relaxed">{mission.intro}</p>
          <p className="mt-4 rounded-2xl bg-sage-soft p-4 text-sm">
            <strong>What you will practice:</strong> {mission.objective} There are no wrong answers to fear: you can always try a different choice and learn why it matters.
          </p>
          <button onClick={() => setPhase("play")} className="mt-6 rounded-full bg-plum px-6 py-3 font-medium text-cream hover:bg-plum-soft">Start mission</button>
        </section>
      )}

      {phase === "play" && (
        <section className="mt-8 space-y-5" aria-live="polite">
          <p className="text-sm text-plum-soft">Decision {nodeIdx + 1} of {mission.nodes.length}</p>
          {node.chat && (
            <div className="space-y-2 rounded-card bg-plum-deep p-5 text-cream" aria-label="Fictional group chat">
              {node.chat.map((m, i) => (
                <p key={i} className="rounded-2xl bg-white/10 px-4 py-2 text-sm"><span className="font-semibold text-peach">{m.from}:</span> {m.text}</p>
              ))}
            </div>
          )}
          <h2 className="font-serif text-2xl">{node.prompt}</h2>

          <div className="space-y-3">
            {node.choices.map((c) => (
              <button key={c.id} disabled={!!picked} onClick={() => pick(c.id)}
                className={`w-full rounded-2xl border-2 p-4 text-left transition ${picked === c.id ? "border-plum bg-white" : "border-transparent bg-white hover:border-sage"} disabled:opacity-60`}>
                {c.text}
              </button>
            ))}
          </div>

          {choice && (
            <div className={`rounded-card border-2 p-6 ${tone[choice.quality].cls}`}>
              <p className="font-serif text-xl">{tone[choice.quality].label}</p>
              <dl className="mt-3 space-y-3 text-sm leading-relaxed">
                <div><dt className="font-semibold">What happens</dt><dd>{choice.outcome}</dd></div>
                <div><dt className="font-semibold">Who could be affected</dt><dd>{choice.affected}</dd></div>
                <div><dt className="font-semibold">Safety risks</dt><dd>{choice.risks}</dd></div>
                {choice.saferAlternative && <div><dt className="font-semibold">A safer option</dt><dd>{choice.saferAlternative}</dd></div>}
                <div><dt className="font-semibold">What this teaches</dt><dd>{choice.objective}</dd></div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => setPicked(null)} className="rounded-full border-2 border-plum px-5 py-2 text-plum hover:bg-plum hover:text-cream">Try a different decision</button>
                {choice.quality !== "harmful" && (
                  <button onClick={next} className="rounded-full bg-plum px-5 py-2 text-cream hover:bg-plum-soft">
                    {nodeIdx + 1 < mission.nodes.length ? "Continue" : "Finish mission"}
                  </button>
                )}
              </div>
              {choice.quality === "harmful" && <p className="mt-3 text-xs">Try another choice to move on. Learning from this one counts.</p>}
            </div>
          )}
        </section>
      )}

      {phase === "debrief" && debrief && (
        <section className="mt-8 space-y-6">
          <div className="rounded-card bg-plum p-8 text-cream">
            <p className="font-serif text-3xl">Mission complete</p>
            <p className="mt-2 text-peach">{debrief.points} learning points earned</p>
          </div>
          <div className="rounded-card bg-white p-6">
            <h2 className="font-serif text-xl">Your decisions</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {debrief.decisions.map((d, i) => (
                <li key={i}><span className="font-semibold">{d.prompt}</span><br />{d.choice.text}
                  {d.tries > 1 && <span className="text-plum-soft"> (you tried {d.tries} options and learned from each)</span>}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-card bg-white p-6">
            <h2 className="font-serif text-xl">Skills practiced</h2>
            <ul className="mt-4 space-y-3">
              {debrief.skills.map((s) => (
                <li key={s.skill}>
                  <div className="flex justify-between text-sm"><span>{s.label}</span><span>{s.earned}/{s.possible}</span></div>
                  <div className="mt-1 h-3 rounded-full bg-cream-deep" role="img" aria-label={`${s.label}: ${s.earned} of ${s.possible}`}>
                    <div className="h-3 rounded-full bg-sage-deep" style={{ width: `${Math.round(s.ratio * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card bg-sage-soft p-6 text-sm leading-relaxed">
            <h2 className="font-serif text-xl">Worth practicing more</h2>
            {debrief.needsPractice.length === 0 ? <p className="mt-2">You showed strong habits across every skill. Try the next mission to build on them.</p> : (
              <ul className="mt-2 list-disc pl-5">{debrief.needsPractice.map((s) => <li key={s.skill}>{s.label}</li>)}</ul>
            )}
            {debrief.next && (
              <p className="mt-4">
                <strong>Recommended next:</strong>{" "}
                <Link href={`/missions/${debrief.next.id}`} className="underline text-plum hover:text-plum-soft">
                  {debrief.next.title}
                </Link>
              </p>
            )}
          </div>
          <div className="flex gap-3">
            <button onClick={restart} className="rounded-full border-2 border-plum px-5 py-2 text-plum hover:bg-plum hover:text-cream">Replay mission</button>
            <Link href="/" className="rounded-full bg-plum px-5 py-2 text-cream hover:bg-plum-soft">Back to home</Link>
          </div>
          <p className="text-xs text-plum-soft">This is educational practice with fictional characters. It is not professional or emergency support. Your progress stays in this browser only.</p>
        </section>
      )}
    </main>
    <WebAppFooter />
    </div>
  );
}
