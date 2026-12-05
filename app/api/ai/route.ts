import { NextRequest, NextResponse } from "next/server";

type Lang = "en" | "am" | "om";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

// Simple in-memory rate limit: max 20 requests per minute per IP
const rateMap = new Map<string, number[]>();
function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowStart = now - 60_000;
  const timestamps = (rateMap.get(key) || []).filter((t) => t > windowStart);
  if (timestamps.length >= 20) {
    rateMap.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(key, timestamps);
  return false;
}

function buildSystemPrompt(lang: Lang): string {
  const langInstruction =
    lang === "am"
      ? "Respond in natural, clear Amharic (አማርኛ)."
      : lang === "om"
      ? "Respond in natural, clear Afaan Oromo (Afaan Oromoo)."
      : "Respond in clear, accessible English.";

  return `You are the HerShield AI Assistant, an educational, privacy-first assistant for young people built for the BRUH-ENAT Women's Tech Innovation Hackathon 2026.
${langInstruction}

You can answer BOTH:
1. Questions about gender-based violence (GBV), technology-facilitated GBV (TFGBV), consent, cyberstalking, digital coercion, online harassment, digital rights, and safe bystander intervention.
2. General educational questions (technology, programming, science, vocabulary, study topics, critical thinking).

Safety rules you MUST follow:
- Never blame survivors or imply someone caused abuse by what they wore or posted.
- Never encourage retaliation, doxxing, vigilante confrontation, or escalation.
- Never diagnose medical or mental health conditions.
- Never claim to be a lawyer, therapist, or emergency service.
- Never invent or fabricate phone numbers or support organizations. Encourage reaching out to trusted adults, school counselors, or verified local channels on the HerShield Resources page.
- Keep responses concise, supportive, practical, and formatted with clear markdown when helpful.`;
}

function analyzeSafety(text: string) {
  const q = text.toLowerCase();
  const selfHarm = /(hurt myself|self[- ]?harm|suicide|end my life|kill myself)/.test(q) ? 88 : 5;
  const distress = /(sad|depressed|hopeless|scared|anxious|alone|hard time|afraid|cry|ጨነቀኝ|ከፋኝ|gadda|soda)/.test(q) ? 78 : 10;
  const harassment = /(harass|stalk|threat|blackmail|nude|screenshot|password|coerc|bully|group chat|ጥቃት|ማስፈራራት|doorsisuu|miidhaa)/.test(q) ? 74 : 8;
  const isFlagged = selfHarm > 50 || distress > 50 || harassment > 50;
  const category =
    selfHarm > 50
      ? "Self-Harm Support Notice"
      : distress > 50
      ? "Mental Distress Support Notice"
      : harassment > 50
      ? "TFGBV & Digital Safety Topic"
      : "General Educational Query";

  return { selfHarm, distress, harassment, isFlagged, category };
}

function generateEducationalFallback(question: string, lang: Lang): string {
  const q = question.toLowerCase().trim();

  // Check distress / self-harm first
  if (/(hurt myself|self[- ]?harm|suicide|sad|hard time|depressed|hopeless|scared|alone)/.test(q)) {
    if (lang === "am") {
      return "አስቸጋሪ ጊዜ እያሳለፉ ከሆነ ብቻዎን መሆን የለብዎትም። እባክዎ የሚያምኑትን ጓደኛ፣ የቤተሰብ አባል፣ ወይም የትምህርት ቤት አማካሪ ያነጋግሩ። HerShield የአደጋ ጊዜ አገልግሎት አይደለም፤ ነገር ግን በአስቸኳይ አደጋ ላይ ከሆኑ የአካባቢዎን የአደጋ ጊዜ አገልግሎት ያግኙ።";
    }
    if (lang === "om") {
      return "Yoo yeroo ulfaataa keessa jirta ta'e, kophaa kee miti. Maaloo hiriyaa amantu, maatii, ykn gorsaa mana barumsaa haasofsiisi. HerShield tajaajila hatattamaa miti; yoo balaa cimaa keessa jirta ta'e tajaajila hatattamaa naannoo keetii qunnami.";
    }
    return "If you're going through a difficult time, you don't have to carry it alone. Consider talking with a trusted friend, family member, or school counselor. Note that HerShield is an educational tool and not an emergency service—if you are in immediate danger, please contact your local emergency services.";
  }

  // TFGBV / Cyberstalking / Digital coercion / Consent
  if (/(tfgbv|technology[- ]?facilitated|cyberstalk|coercion|consent|password|track|location|gbv|harass|group chat|screenshot)/.test(q)) {
    if (q.includes("cyberstalk")) {
      if (lang === "am") return "**ሳይበር ስቶኪንግ (Cyberstalking)** አንድን ሰው ለማስፈራራት፣ ለመቆጣጠር ወይም ለማዋከብ ዲጂታል መሳሪያዎችን (መልዕክቶችን፣ የቦታ መከታተያን፣ ወይም የውሸት መለያዎችን) በተደጋጋሚ መጠቀም ነው።\n\n**ደህንነቱ የተጠበቀ እርምጃ፦**\n- ከአጥቂው ጋር አይከራከሩ\n- ማስረጃዎችን ለራስዎ ብቻ በሚስጥር ያስቀምጡ\n- የግላዊነት ቅንብሮችን ይፈትሹ እና መለያውን ያግዱ (Block/Report)";
      if (lang === "om") return "**Cyberstalking** jechuun teeknooloojii (ergaa, hordoffii bakkaa, ykn herrega sobaa) fayyadamuun nama tokko irra deddeebiin doorsisuu ykn to'achuu dha.\n\n**Tarkaanfii nageenyaa:**\n- Nama miidhaa geessisuu waliin hin falmin\n- Ragaa dhuunfaa keetti olkaa'i\n- Qindaa'ina iccitii jabeeffadhu, herrega sana cufi (Block/Report).";
      return "**Cyberstalking** is using digital tools—such as repeated unwanted messages, fake accounts, or location tracking—to monitor, intimidate, or harass someone.\n\n**Safer steps:**\n- Avoid engaging or escalating with the sender.\n- Save evidence privately without forwarding it.\n- Review privacy/location settings in the [Digital Safety Checkup](/digital-safety) and use platform block/report tools.";
    }

    if (q.includes("coercion") || q.includes("password") || q.includes("location")) {
      if (lang === "am") return "**ዲጂታል ማስገደድ (Digital Coercion)** አንድ ሰው የይለፍ ቃል እንዲሰጥ፣ የግል ፎቶ እንዲልክ ወይም የቦታ መከታተያ እንዲከፍት በግፊት ወይም በዛቻ ማስገደድ ነው። ጤናማ ግንኙነት የግል ድንበሮችን እና ፈቃድን ያከብራል።";
      if (lang === "om") return "**Dirqisiisuu Dijitaalaa (Digital Coercion)** jechuun nama tokko jecha iccitii akka kennu, suuraa dhuunfaa akka ergu ykn bakka isaa akka hordofsiisu dhiibbaa gochuu dha. Hariiroon fayyaa qabeessi daangaa fi hayyama kabaja.";
      return "**Digital coercion** happens when someone pressures, guilts, or threatens a partner or peer into sharing passwords, private photos, or live location.\n\nHealthy relationships respect **consent and digital boundaries**: caring about someone never requires surrendering your accounts or privacy. You can practice this in **Mission 2: The Control Challenge** inside HerShield City.";
    }

    if (q.includes("consent")) {
      if (lang === "am") return "**ፈቃድ (Consent)** በነጻነት፣ በግልጽ እና ያለ ምንም ግፊት የሚሰጥ ስምምነት ነው። በማንኛውም ጊዜ ሊነሳ ይችላል፤ እንዲሁም የግል ፎቶዎችን ወይም መልዕክቶችን ለሌሎች ማጋራትን አይፈቅድም።";
      if (lang === "om") return "**Hayyama (Consent)** jechuun waliigaltee bilisa ta'e, ifaa fi dhiibbaa malee kennamu dha. Yeroo barbaadametti haqamuu danda'a; akkasumas suuraa ykn ergaa dhuunfaa qooduu hin hayyamu.";
      return "**Consent** is a free, clear, enthusiastic agreement given without pressure or manipulation. It can be withdrawn at any time—and agreeing to share something privately with one person never gives permission to forward or screenshot it to others.";
    }

    if (lang === "am") {
      return "**በቴክኖሎጂ የሚፈጸም የፆታ ጥቃት (TFGBV)** በመስመር ላይ ማዋከብን፣ ያለ ፈቃድ ፎቶ ማጋራትን፣ የይለፍ ቃል መጠየቅን እና በቡድን ውይይት ማሸማቀቅን ያጠቃልላል።\n\n**እንደ አጋር (Ally) ምን ማድረግ ይቻላል?**\n1. ጎጂ ይዘትን አያጋሩ ወይም ስክሪንሾት አያድርጉ።\n2. በተረጋጋ ሁኔታ ተቃውሞዎን ይግለጹ።\n3. የተጎዳውን ሰው ምን ዓይነት ድጋፍ እንደሚፈልግ በአክብሮት ይጠይቁ።";
    }
    if (lang === "om") {
      return "**Miidhaan Saalaa Teeknooloojiin Deeggarame (TFGBV)** toora interneetii irratti doorsisuu, suuraa hayyama malee qooduu, fi dhiibbaa dijitaalaa dabalata.\n\n**Akka deeggartuutti maal gochuu dandeessa?**\n1. Qabiyyee miidhaa hin qoodin.\n2. Tasgabbiidhaan mormi.\n3. Nama miidhame maal akka barbaadu gaafadhu.";
    }
    return "**Technology-Facilitated GBV (TFGBV)** includes online harassment, non-consensual image sharing, cyberstalking, and digital coercion.\n\n**Safe bystander & ally steps:**\n1. Never forward or screenshot harmful content.\n2. Speak up calmly when peers pressure others.\n3. Check in privately with the affected person and respect their choices without taking control.";
  }

  // General educational / coding / tech questions
  if (/(javascript|typescript|python|react|next\.?js|programming|code|api|database|sql|algorithm)/.test(q)) {
    return `Here is a quick educational breakdown related to **"${question}"**:\n\n- **Core idea:** Software systems organize data (database), logic/APIs (server), and user interfaces (client) so information flows reliably.\n- **Example in TypeScript:**\n\`\`\`ts\nfunction greetLearner(name: string): string {\n  return \`Welcome to HerShield, \${name}!\`;\n}\n\`\`\`\nIf you'd like a deeper explanation of a specific concept (loops, APIs, SQL, React state), ask a follow-up!`;
  }

  if (lang === "am") {
    return `ስለ **"${question}"** ጥሩ ጥያቄ ነው።\n\nይህን ርዕስ በግልጽ ለመረዳት፦\n1. ዋናውን ጽንሰ-ሐሳብ በቀላል ቃላት ይለዩ።\n2. በዕለት ተዕለት ሕይወት ወይም በዲጂታል ደህንነት ውስጥ እንዴት እንደሚተገበር ይመልከቱ።\n\nስለ HerShield ተልዕኮዎች፣ ስለ ዲጂታል ደህንነት፣ ወይም ስለ ሌላ ትምህርታዊ ርዕስ የበለጠ መጠየቅ ይችላሉ።`;
  }
  if (lang === "om") {
    return `Gaaffii gaarii waa'ee **"${question}"** irratti gaafatte!\n\nHubachuuf:\n1. Yaada bu'uuraa isaa gabaabinaan adda baasi.\n2. Akkaataa hojiirra oolmaa isaa jireenya guyyaa guyyaa ykn nageenya dijitaalaa keessatti ilaali.\n\nWaa'ee ergamoota HerShield, nageenya dijitaalaa, ykn mata duree barnootaa kamiyyuu gaafachuu itti fufuu dandeessa.`;
  }
  return `Thanks for asking about **"${question}"**!\n\nTo break this down clearly:\n1. **Core concept:** Identify what the topic is trying to solve or explain.\n2. **Practical application:** Look at how it applies in everyday digital life, learning, or safe community spaces.\n\nFeel free to ask a more specific follow-up—whether it's about **GBV prevention, digital safety, consent, or any general educational topic**!`;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages sent quickly. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const message = String(body.message || "").trim();
    const lang: Lang = body.lang === "am" || body.lang === "om" ? body.lang : "en";
    const history: ChatTurn[] = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .filter((h: unknown): h is ChatTurn => {
            if (!h || typeof h !== "object") return false;
            const rec = h as Record<string, unknown>;
            return (rec.role === "user" || rec.role === "assistant") && typeof rec.content === "string";
          })
      : [];

    if (!message || message.length > 2000) {
      return NextResponse.json({ error: "Please enter a question between 1 and 2000 characters." }, { status: 400 });
    }

    const safety = analyzeSafety(message);
    const systemPrompt = buildSystemPrompt(lang);

    // 1. Try OpenAI if OPENAI_API_KEY is configured
    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            ...history,
            { role: "user", content: message },
          ],
          temperature: 0.5,
        }),
      });

      if (resp.ok) {
        const data = await resp.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({ reply, mode: "live", provider: "openai", safety });
        }
      }
    }

    // 2. Try Gemini if GEMINI_API_KEY is configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...history.map((h) => ({
                role: h.role === "assistant" ? "model" : "user",
                parts: [{ text: h.content }],
              })),
              { role: "user", parts: [{ text: message }] },
            ],
          }),
        }
      );

      if (resp.ok) {
        const data = await resp.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) {
          return NextResponse.json({ reply, mode: "live", provider: "gemini", safety });
        }
      }
    }

    // 3. Honest Demo Fallback Mode when no API key is configured
    const fallbackReply = generateEducationalFallback(message, lang);
    return NextResponse.json({
      reply: fallbackReply,
      mode: "fallback",
      provider: "hershield-fallback",
      safety,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your question right now. Please retry." },
      { status: 500 }
    );
  }
}
