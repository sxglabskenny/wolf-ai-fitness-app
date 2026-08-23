/**
 * Nutrition math: energy needs, protein targets, and the day-level
 * "what's left / what's next" calculations the dashboard renders.
 * No AI calls here — this is plain, auditable sports-nutrition arithmetic
 * (Mifflin-St Jeor + activity multiplier + goal-based deficit).
 */

import type { Ambition, Goal, Sex } from "@/lib/types";

export interface OnboardingInput {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  goal: Goal;
  ambition: Ambition;
  activityLevel: "sedentary" | "moderate" | "active";
}

export interface PersonalPlan {
  calorieTarget: number;
  proteinTargetG: number;
  estimatedWeeks: number;
  tdee: number;
  deficit: number;
}

const ACTIVITY_MULTIPLIER: Record<OnboardingInput["activityLevel"], number> = {
  sedentary: 1.3,
  moderate: 1.5,
  active: 1.75,
};

const AMBITION_DEFICIT_PCT: Record<Ambition, number> = {
  relaxed: 0.12,
  balanced: 0.2,
  ambitious: 0.28,
};

/** Mifflin-St Jeor basal metabolic rate. */
function bmr(input: OnboardingInput): number {
  const base = 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age;
  return input.sex === "male" ? base + 5 : base - 161;
}

export function buildPersonalPlan(input: OnboardingInput, goalWeightKg: number): PersonalPlan {
  const tdee = Math.round(bmr(input) * ACTIVITY_MULTIPLIER[input.activityLevel]);

  if (input.goal === "build_muscle") {
    const calorieTarget = Math.round(tdee * 1.08);
    return {
      tdee,
      deficit: calorieTarget - tdee,
      calorieTarget,
      proteinTargetG: Math.round(input.weightKg * 2.0),
      estimatedWeeks: 16,
    };
  }

  if (input.goal === "maintain") {
    return {
      tdee,
      deficit: 0,
      calorieTarget: tdee,
      proteinTargetG: Math.round(input.weightKg * 1.8),
      estimatedWeeks: 0,
    };
  }

  const deficitPct = AMBITION_DEFICIT_PCT[input.ambition];
  const calorieTarget = Math.max(1200, Math.round(tdee * (1 - deficitPct)));
  const kgToLose = Math.max(0, input.weightKg - goalWeightKg);
  const weeklyLossKg = input.ambition === "relaxed" ? 0.4 : input.ambition === "balanced" ? 0.6 : 0.85;
  const estimatedWeeks = weeklyLossKg > 0 ? Math.max(1, Math.round(kgToLose / weeklyLossKg)) : 0;

  return {
    tdee,
    deficit: calorieTarget - tdee,
    calorieTarget,
    proteinTargetG: Math.round(input.weightKg * 2.2),
    estimatedWeeks,
  };
}

export interface DayTotals {
  calorieTarget: number;
  proteinTargetG: number;
  consumedKcal: number;
  consumedProteinG: number;
}

export function remainingKcal(day: DayTotals): number {
  return day.calorieTarget - day.consumedKcal;
}

export function remainingProteinG(day: DayTotals): number {
  return Math.max(0, day.proteinTargetG - day.consumedProteinG);
}

/** 0-100 composite "Today Score" from adherence to the day's four core levers. */
export function computeTodayScore(input: {
  calorieAdherence: number; // consumed / target, can exceed 1
  proteinAdherence: number; // consumed / target
  stepsAdherence: number; // consumed / target
  trainingDone: boolean;
  trainingScheduledToday: boolean;
}): number {
  const calorieScore = 100 - Math.min(100, Math.abs(1 - input.calorieAdherence) * 140);
  const proteinScore = Math.min(100, input.proteinAdherence * 100);
  const stepsScore = Math.min(100, input.stepsAdherence * 100);
  const trainingScore = input.trainingScheduledToday ? (input.trainingDone ? 100 : 55) : 90;

  const weighted =
    calorieScore * 0.3 + proteinScore * 0.3 + stepsScore * 0.2 + trainingScore * 0.2;

  return Math.max(0, Math.min(99, Math.round(weighted)));
}

export function scoreLabel(score: number): string {
  if (score >= 85) return "Sehr guter Tag";
  if (score >= 65) return "Guter Tag";
  if (score >= 45) return "Solider Tag";
  return "Heute wird's knapp";
}
