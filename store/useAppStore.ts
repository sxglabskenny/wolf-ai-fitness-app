"use client";

import { create } from "zustand";
import type { CoachMessage, Goals, MealStatus, User } from "@/lib/types";
import {
  DEMO_GOALS,
  DEMO_STREAK_DAYS,
  DEMO_TODAY_FIXED_MEALS,
  DEMO_TODAY_STEPS,
  DEMO_USER,
  buildDemoWeightHistory,
} from "@/lib/data/demo-data";
import { computeTodayScore } from "@/lib/ai/nutrition";

export interface DinnerSlot {
  time: string;
  name: string;
  kcal: number;
  proteinG: number;
  status: MealStatus;
}

interface AppState {
  user: User;
  goals: Goals;
  weightHistory: ReturnType<typeof buildDemoWeightHistory>;
  streakDays: number;

  steps: number;
  pizzaMode: boolean;
  dinner: DinnerSlot;

  chat: CoachMessage[];
  recipeFilter: string;

  // derived
  todayCalories: () => number;
  todayProtein: () => number;
  todayScore: () => number;

  // actions
  applyMeal: (meal: { name: string; kcal: number; proteinG: number }) => void;
  applyPizzaPlan: () => void;
  increaseStepsTarget: (by: number) => void;
  pushChatMessage: (message: CoachMessage) => void;
  setRecipeFilter: (id: string) => void;
}

const FIXED_KCAL = DEMO_TODAY_FIXED_MEALS.reduce((s, m) => s + m.kcal, 0);
const FIXED_PROTEIN = DEMO_TODAY_FIXED_MEALS.reduce((s, m) => s + m.proteinG, 0);

export const useAppStore = create<AppState>((set, get) => ({
  user: DEMO_USER,
  goals: DEMO_GOALS,
  weightHistory: buildDemoWeightHistory(),
  streakDays: DEMO_STREAK_DAYS,

  steps: DEMO_TODAY_STEPS,
  pizzaMode: false,
  dinner: { time: "19:30", name: "Abendessen", kcal: 0, proteinG: 0, status: "open" },

  chat: [],
  recipeFilter: "all",

  todayCalories: () => FIXED_KCAL + get().dinner.kcal,
  todayProtein: () => FIXED_PROTEIN + get().dinner.proteinG,
  todayScore: () => {
    const { goals, steps } = get();
    return computeTodayScore({
      calorieAdherence: get().todayCalories() / goals.calorieTarget,
      proteinAdherence: get().todayProtein() / goals.proteinTargetG,
      stepsAdherence: steps / goals.stepsTarget,
      trainingDone: true,
      trainingScheduledToday: false,
    });
  },

  applyMeal: (meal) =>
    set({
      pizzaMode: false,
      dinner: { time: "19:30", name: meal.name, kcal: meal.kcal, proteinG: meal.proteinG, status: "done" },
    }),

  applyPizzaPlan: () =>
    set({
      pizzaMode: true,
      dinner: { time: "19:30", name: "🍕 Pizza-Abend", kcal: 900, proteinG: 0, status: "planned" },
    }),

  increaseStepsTarget: (by) => set((s) => ({ goals: { ...s.goals, stepsTarget: s.goals.stepsTarget + by } })),

  pushChatMessage: (message) => set((s) => ({ chat: [...s.chat, message] })),

  setRecipeFilter: (id) => set({ recipeFilter: id }),
}));

/** Fixed, already-logged meals — never mutated, always shown ahead of the flexible dinner slot. */
export const FIXED_MEALS = DEMO_TODAY_FIXED_MEALS;
