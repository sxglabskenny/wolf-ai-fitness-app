/**
 * AI Coach service layer.
 * -------------------------------------------------------------------------
 * `getCoachReply` is the ONLY function the UI calls. It is guaranteed to
 * resolve — never throw — so the app can never "break" because no AI
 * provider is configured. Behavior:
 *
 *   1. No provider key present  -> deterministic demo reply (rule-based,
 *      using the same nutrition/decision-engine math as the rest of the app).
 *   2. Provider key present     -> call the LLM with COACH_SYSTEM_PROMPT.
 *      On any network/provider error, fall back to the demo reply instead
 *      of surfacing a raw error to the user.
 *
 * This mirrors the product requirement: "App darf niemals kaputtgehen,
 * wenn keine AI API konfiguriert wurde."
 */

import type { CoachCard, Meal } from "@/lib/types";
import { decidePlanAction } from "@/lib/ai/decision-engine";
import { buildCoachUserPrompt, COACH_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import type { WeightEntry } from "@/lib/types";

export interface CoachContext {
  remainingKcal: number;
  remainingProteinG: number;
  stepsTarget: number;
  currentSteps: number;
  mealOptions: Meal[];
  weightHistory: WeightEntry[];
  adherence: { calorieAdherencePct: number; proteinAdherencePct: number };
}

export interface CoachReply {
  text: string;
  card?: CoachCard;
}

/** True when a real LLM provider is configured via env vars. */
export function isAIConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY);
}

export async function getCoachReply(userMessage: string, ctx: CoachContext): Promise<CoachReply> {
  if (!isAIConfigured()) {
    return demoReply(userMessage, ctx);
  }

  try {
    return await callLLM(userMessage, ctx);
  } catch {
    // Never surface a raw provider error to the user — the demo/rule-based
    // reply is always a valid, useful answer.
    return demoReply(userMessage, ctx);
  }
}

/* -------------------------------------------------------------------------
 * Demo / rule-based replies — the default behavior, and what runs in every
 * environment without secrets configured.
 * ---------------------------------------------------------------------- */

function demoReply(userMessage: string, ctx: CoachContext): CoachReply {
  const msg = userMessage.toLowerCase();

  if (msg.includes("pizza")) {
    return {
      text: `Kein Problem. Du hast aktuell noch ${ctx.remainingKcal} kcal verfügbar. Ich reserviere dir 900 kcal für heute Abend und passe den Rest deines Tages entsprechend an.`,
      card: { type: "day_replan", reservedKcal: 900, label: "🍕 Pizza-Abend" },
    };
  }

  if (msg.includes("hunger")) {
    return {
      text: `Du hast noch ${ctx.remainingProteinG} g Protein und ${ctx.remainingKcal} kcal übrig. Ein proteinreicher Snack hält dich am längsten satt.`,
      card: {
        type: "meal_options",
        meals: ctx.mealOptions.slice(0, 1),
        remainingKcal: ctx.remainingKcal,
        remainingProteinG: ctx.remainingProteinG,
      },
    };
  }

  if (msg.includes("stagn")) {
    const result = decidePlanAction(ctx.weightHistory, ctx.adherence);
    return {
      text: "Dein Gewichtstrend hat sich zuletzt kaum verändert. Ich würde deine Kalorien noch nicht reduzieren.",
      card: { type: "decision", decision: result.headline, reasons: result.reasons },
    };
  }

  if (msg.includes("fehlt")) {
    return {
      text: `Heute fehlen dir noch ${ctx.remainingProteinG} g Protein, und du hast ${ctx.remainingKcal} kcal Budget übrig. Schritte: ${ctx.currentSteps} von ${ctx.stepsTarget}.`,
    };
  }

  if (msg.includes("woche") || msg.includes("analys")) {
    const result = decidePlanAction(ctx.weightHistory, ctx.adherence);
    return {
      text: "Deine Woche im Überblick — hier ist meine Einschätzung.",
      card: { type: "decision", decision: result.headline, reasons: result.reasons },
    };
  }

  return {
    text: `Basierend auf deinem heutigen Stand würde ich als Nächstes eine proteinreiche Mahlzeit einplanen (${ctx.remainingProteinG} g offen). Soll ich dir Optionen zusammenstellen?`,
    card: {
      type: "meal_options",
      meals: ctx.mealOptions,
      remainingKcal: ctx.remainingKcal,
      remainingProteinG: ctx.remainingProteinG,
    },
  };
}

/* -------------------------------------------------------------------------
 * Real LLM call — only reached when a provider key is configured.
 * Swap the fetch target/body for whichever provider you enable via env.
 * ---------------------------------------------------------------------- */

async function callLLM(userMessage: string, ctx: CoachContext): Promise<CoachReply> {
  const prompt = buildCoachUserPrompt({
    userMessage,
    todayContext: `${ctx.remainingKcal} kcal übrig, ${ctx.remainingProteinG} g Protein übrig, ${ctx.currentSteps}/${ctx.stepsTarget} Schritte.`,
    planContext: `Kalorien-Adhärenz ${ctx.adherence.calorieAdherencePct}%, Protein-Adhärenz ${ctx.adherence.proteinAdherencePct}%.`,
  });

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("No provider configured");

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: COACH_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
    }),
  });

  if (!res.ok) throw new Error(`Coach provider error: ${res.status}`);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("Empty provider response");

  return { text };
}
