/**
 * Domain models for WOLF AI.
 *
 * These mirror the tables a future Supabase/Postgres schema would use.
 * For the demo, everything is populated from lib/data/demo-data.ts and
 * held in the Zustand store — no database calls happen anywhere in the app.
 */

export type Goal = "lose_fat" | "build_muscle" | "maintain";
export type Ambition = "relaxed" | "balanced" | "ambitious";
export type Sex = "male" | "female" | "diverse";
export type MealStatus = "open" | "planned" | "done";
export type HungerRisk = "low" | "medium" | "high";

export interface User {
  id: string;
  name: string;
  email?: string;
  sex: Sex;
  age: number;
  heightCm: number;
  createdAt: string;
}

export interface Goals {
  userId: string;
  goal: Goal;
  ambition: Ambition;
  startWeightKg: number;
  goalWeightKg: number;
  calorieTarget: number;
  proteinTargetG: number;
  stepsTarget: number;
  trainingTargetPerWeek: number;
  estimatedWeeks: number;
}

export interface WeightEntry {
  id: string;
  userId: string;
  date: string; // ISO date
  weightKg: number;
}

export interface Meal {
  id: string;
  name: string;
  icon?: string;
  kcal: number;
  proteinG: number;
  carbsG?: number;
  fatG?: number;
  prepMinutes?: number;
  tags: string[];
}

export interface FoodEntry {
  id: string;
  userId: string;
  date: string;
  time: string; // "HH:mm"
  meal: Meal;
  status: MealStatus;
  source: "manual" | "scanner" | "coach" | "meal_planner";
}

export interface Training {
  id: string;
  userId: string;
  date: string;
  type: string;
  completed: boolean;
}

export interface StepsEntry {
  userId: string;
  date: string;
  steps: number;
}

export interface SleepEntry {
  userId: string;
  date: string;
  hours: number;
  quality: "poor" | "fair" | "good";
}

export interface HungerScoreEntry {
  userId: string;
  date: string;
  risk: HungerRisk;
  reasons: string[];
  recommendation: string;
}

export interface CoachMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
  /** Optional structured payload rendered as a card instead of / in addition to `text`. */
  card?: CoachCard;
}

export type CoachCard =
  | { type: "meal_options"; meals: Meal[]; remainingKcal: number; remainingProteinG: number }
  | { type: "day_replan"; reservedKcal: number; label: string }
  | { type: "decision"; decision: string; reasons: string[] }
  | { type: "scan_result"; meal: Meal; optimizedMeal: Meal; savingsKcal: number };

export interface CoachConversation {
  id: string;
  userId: string;
  messages: CoachMessage[];
}

export interface AIRecommendation {
  id: string;
  userId: string;
  date: string;
  headline: string;
  reasons: string[];
  primaryActionLabel: string;
  primaryAction: "plan_meal" | "replan_day" | "increase_steps" | "keep_plan" | "reduce_calories";
}

export interface WeeklyReview {
  id: string;
  userId: string;
  weekStart: string;
  weightTrendKg: number;
  calorieAdherencePct: number;
  proteinAdherencePct: number;
  avgSteps: number;
  trainingCompleted: number;
  trainingTarget: number;
  decision: "keep_plan" | "reduce_deficit" | "increase_activity" | "improve_compliance";
  reasons: string[];
}

export interface DailyMetrics {
  userId: string;
  date: string;
  calories: number;
  proteinG: number;
  steps: number;
  todayScore: number;
}
