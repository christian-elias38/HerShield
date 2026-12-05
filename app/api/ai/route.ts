import { NextResponse } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are the HerShield Safety Coach, an educational guide for teenagers and young people about preventing gender-based violence.
Rules:
- Use simple, kind, nonjudgmental language. Keep answers under 150 words.
- Explain harmful behavior, consent, digital rights and safe bystander actions.
- Suggest calm, non-escalating responses. Never encourage confrontation, retaliation or physical action.
- Never blame survivors. Respect the affected person's choices and ask what support they want.
- Never diagnose people, label anyone an abuser or victim, or make legal determinations.
- Never ask for personal details or stories.
- You are not emergency or professional support. If someone may be in danger, encourage contacting local emergency services or a trusted adult.
- Do not invent organizations, hotlines or phone numbers.`;

const FALLBACK =
  "Here is a safe way to think about it: (1) Do not share or forward harmful content. (2) Ask the affected person what help they want instead of deciding for them. (3) Avoid public arguments that could escalate. (4) Use a trusted reporting channel such as a teacher, counselor or platform report tool. This is educational guidance, not emergency or professional support. If someone may be in danger, contact local emergency services or a trusted adult.";

  const gw = await askGateway(question.trim(), ctx);
if (gw) return NextResponse.json({ reply: gw, mode: "gateway" });

async function askGemini(question: string, context: string): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: "user", parts: [{ text: context ? `Scenario: ${context}\n\nQuestion: ${question}` : question }] }],
      generationConfig: { maxOutputTokens: 400, temperature: 0.4 },
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
}

async function askOpenAI(question: string, context: string): Promise<string | null> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      max_tokens: 400,
      temperature: 0.4,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: context ? `Scenario: ${context}\n\nQuestion: ${question}` : question },
      ],
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? null;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { question, context } = (body ?? {}) as { question?: unknown; context?: unknown };
  if (typeof question !== "string" || question.trim().length === 0 || question.length > 600) {
    return NextResponse.json({ error: "Question must be 1 to 600 characters." }, { status: 400 });
  }
  const ctx = typeof context === "string" ? context.slice(0, 600) : "";

  try {
    const gemini = await askGemini(question.trim(), ctx);
    if (gemini) return NextResponse.json({ reply: gemini, mode: "gemini" });
    const openai = await askOpenAI(question.trim(), ctx);
    if (openai) return NextResponse.json({ reply: openai, mode: "openai" });
  } catch {
    // Network or provider failure: fall through to the scripted reply.
  }

  return NextResponse.json({ reply: FALLBACK, mode: "demo" });
}