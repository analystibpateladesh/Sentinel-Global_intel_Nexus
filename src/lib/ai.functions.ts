import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const AI_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";

async function callAI(system: string, user: string, model = "google/gemini-2.5-flash"): Promise<string> {
  const key = process.env.LOVABLE_API_KEY;
  if (!key) throw new Error("LOVABLE_API_KEY not configured");
  const res = await fetch(AI_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });
  if (res.status === 429) throw new Error("Rate limit reached. Try again shortly.");
  if (res.status === 402) throw new Error("AI credits exhausted. Top up in Settings → Workspace → Usage.");
  if (!res.ok) throw new Error(`AI error ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? "";
}

export const generateDailyBrief = createServerFn({ method: "POST" })
  .inputValidator(z.object({ headlines: z.array(z.string()).max(40) }).parse)
  .handler(async ({ data }) => {
    const sys = `You are SENTINEL, a senior all-source intelligence analyst. Produce a tight Daily Intelligence Brief in the style of the President's Daily Brief. Output strict markdown with sections:
## EXECUTIVE SUMMARY (3 bullets max)
## KEY DEVELOPMENTS (4-6 bullets, each prefixed with a region tag like [EUR], [MEA], [INDO-PAC], [CYBER])
## INDICATORS & WARNINGS (2-3 bullets)
## ANALYST'S NOTE (1 short paragraph)
Be precise, sober, no speculation. Cite no sources by name; you're synthesizing.`;
    const usr = `Today's open-source headlines:\n\n${data.headlines.map((h, i) => `${i + 1}. ${h}`).join("\n")}`;
    return { brief: await callAI(sys, usr) };
  });

export const analyzeIntelligence = createServerFn({ method: "POST" })
  .inputValidator(z.object({ text: z.string().min(20).max(20000), question: z.string().max(500).optional() }).parse)
  .handler(async ({ data }) => {
    const sys = `You are an intelligence analyst applying ICD-203 analytic standards. Produce strict markdown:
## BLUF (Bottom Line Up Front)
## KEY JUDGMENTS (use estimative language: "almost certain", "likely", "unlikely" with confidence: HIGH/MED/LOW)
## EVIDENCE & SOURCING ASSESSMENT
## ALTERNATIVE HYPOTHESES (at least 2)
## INTELLIGENCE GAPS
## RECOMMENDED COLLECTION
Be rigorous, expose assumptions, do not invent facts.`;
    const usr = data.question
      ? `Analyst question: ${data.question}\n\nMaterial:\n${data.text}`
      : `Material to analyze:\n${data.text}`;
    return { analysis: await callAI(sys, usr, "google/gemini-2.5-pro") };
  });

export const strategyAnalysis = createServerFn({ method: "POST" })
  .inputValidator(z.object({
    scenario: z.string().min(20).max(8000),
    actors: z.array(z.string()).max(20).optional(),
  }).parse)
  .handler(async ({ data }) => {
    const sys = `You are a strategic analyst trained in Clausewitz, Boyd's OODA, Lykke's ends-ways-means, and modern hybrid warfare. Produce strict markdown:
## STRATEGIC CONTEXT
## ACTORS & INTERESTS (table-style bullets per actor: objectives | red lines | leverage)
## CENTERS OF GRAVITY
## ENDS / WAYS / MEANS analysis
## COURSES OF ACTION (3 distinct COAs with 1-line risk assessment each)
## INDICATORS TO MONITOR
Be sober and concrete.`;
    const usr = `Scenario:\n${data.scenario}${data.actors?.length ? `\n\nActors of interest: ${data.actors.join(", ")}` : ""}`;
    return { analysis: await callAI(sys, usr, "google/gemini-2.5-pro") };
  });
