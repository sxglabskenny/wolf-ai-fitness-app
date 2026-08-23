/**
 * Adaptive Coaching Engine
 * -------------------------------------------------------------------------
 * Rule-based decision logic that decides whether WOLF AI keeps the current
 * plan, tightens the deficit, nudges activity up, or asks for better
 * compliance before touching calories at all. This file has no dependency
 * on any LLM — it is deterministic and fully unit-testable, and it is what
 * actually powers the "Next Best Action" and "Weekly Review" screens.
 *
 * Rules (from the product spec):
 *  - weekly loss > 1% of bodyweight        -> deficit is likely too aggressive
 *  - weekly loss between 0.4% and 0.8%     -> plan is working, keep it
 *  - 14 days no progress AND adherence>85% -> raise activity or trim calories moderately
 *  - adherence < 70%                       -> do NOT cut calories, fix compliance first
 */

import type { WeightEntry } from "@/lib/types";

export type PlanDecision =
  | "reduce_deficit"
  | "keep_plan"
  | "increase_activity"
  | "improve_compliance"
  | "reduce_calories_moderately";

export interface DecisionResult {
  decision: PlanDecision;
  headline: string;
  reasons: string[];
}

/** Smooths daily weigh-ins with a trailing window to avoid reacting to noise. */
export function smoothWeights(entries: WeightEntry[], window = 4): number[] {
  return entries.map((_, i) => {
    const slice = entries.slice(Math.max(0, i - window + 1), i + 1);
    const avg = slice.reduce((sum, e) => sum + e.weightKg, 0) / slice.length;
    return Math.round(avg * 100) / 100;
  });
}

/** % of bodyweight lost per week, based on the smoothed trend of the last 7 entries. */
export function weeklyLossPercent(entries: WeightEntry[]): number {
  if (entries.length < 2) return 0;
  const smoothed = smoothWeights(entries);
  const week = smoothed.slice(-7);
  const first = week[0] ?? smoothed[0]!;
  const last = week[week.length - 1] ?? smoothed[smoothed.length - 1]!;
  if (!first) return 0;
  const dropKg = first - last;
  return (dropKg / first) * 100;
}

/** Days since the trend last moved meaningfully (>0.1% bodyweight) in the goal direction. */
export function daysWithoutProgress(entries: WeightEntry[]): number {
  if (entries.length < 2) return 0;
  const smoothed = smoothWeights(entries);
  let days = 0;
  for (let i = smoothed.length - 1; i > 0; i--) {
    const cur = smoothed[i]!;
    const prev = smoothed[i - 1]!;
    const changePct = Math.abs((prev - cur) / prev) * 100;
    if (changePct < 0.1) days++;
    else break;
  }
  return days;
}

export interface AdherenceInput {
  calorieAdherencePct: number; // 0-100
  proteinAdherencePct: number; // 0-100
}

/**
 * Core adaptive-coaching decision. Adherence is checked first: a struggling
 * user never gets a calorie cut as the first move, regardless of the scale.
 */
export function decidePlanAction(
  weightHistory: WeightEntry[],
  adherence: AdherenceInput
): DecisionResult {
  const lossPct = weeklyLossPercent(weightHistory);
  const stagnantDays = daysWithoutProgress(weightHistory);

  if (adherence.calorieAdherencePct < 70) {
    return {
      decision: "improve_compliance",
      headline: "Nicht die Kalorien anpassen — erst die Umsetzung stabilisieren.",
      reasons: [
        `Kalorien-Adhärenz liegt bei nur ${Math.round(adherence.calorieAdherencePct)}%`,
        "Ein neues, härteres Ziel würde das Problem nicht lösen",
        "WOLF AI priorisiert Konsistenz vor weiterer Restriktion",
      ],
    };
  }

  if (lossPct > 1) {
    return {
      decision: "reduce_deficit",
      headline: "Dein Defizit ist wahrscheinlich zu aggressiv.",
      reasons: [
        `Gewichtsverlust liegt bei ${lossPct.toFixed(1)}% des Körpergewichts / Woche (>1%)`,
        "Risiko für Muskel- und Energieverlust steigt",
        "Ein moderateres Tempo ist langfristig stabiler",
      ],
    };
  }

  if (lossPct >= 0.4 && lossPct <= 0.8) {
    return {
      decision: "keep_plan",
      headline: "Dein Fortschritt liegt exakt im Zielbereich.",
      reasons: [
        `Gewicht sinkt im Zielbereich (${lossPct.toFixed(1)}% / Woche)`,
        `Protein-Adhärenz bei ${Math.round(adherence.proteinAdherencePct)}%`,
        "Aktivität und Defizit funktionieren bereits — es gibt aktuell keinen Grund für eine Anpassung",
      ],
    };
  }

  if (stagnantDays >= 14 && adherence.calorieAdherencePct > 85) {
    return {
      decision: "increase_activity",
      headline: "Aktivität leicht erhöhen statt sofort die Kalorien zu senken.",
      reasons: [
        `${stagnantDays} Tage ohne klaren Fortschritt`,
        `Adhärenz weiterhin hoch (${Math.round(adherence.calorieAdherencePct)}%) — das Problem ist nicht die Umsetzung`,
        "Mehr Output ist der sanftere erste Hebel",
      ],
    };
  }

  return {
    decision: "keep_plan",
    headline: "Plan unverändert lassen und weiter beobachten.",
    reasons: [
      "Noch nicht genug Signal für eine Anpassung",
      `Adhärenz: ${Math.round(adherence.calorieAdherencePct)}% Kalorien, ${Math.round(adherence.proteinAdherencePct)}% Protein`,
    ],
  };
}

/** Human-readable label for a decision, used on buttons and pills. */
export function decisionLabel(decision: PlanDecision): string {
  switch (decision) {
    case "keep_plan":
      return "Plan unverändert lassen";
    case "reduce_deficit":
      return "Defizit reduzieren";
    case "increase_activity":
      return "Aktivität erhöhen";
    case "improve_compliance":
      return "Compliance verbessern";
    case "reduce_calories_moderately":
      return "Kalorien moderat reduzieren";
  }
}
