/**
 * Deterministic demo dataset for the "Kenny" account.
 * No login, no backend — everything the app renders on first load comes
 * from here. Numbers are chosen to be internally consistent across every
 * screen (dashboard remaining-macros == coach math == weekly review == share card).
 */

import type { Goals, Meal, User, WeightEntry } from "@/lib/types";

export const DEMO_USER: User = {
  id: "demo-kenny",
  name: "Kenny",
  sex: "male",
  age: 33,
  heightCm: 182,
  createdAt: "2026-08-01T00:00:00.000Z",
};

export const DEMO_GOALS: Goals = {
  userId: DEMO_USER.id,
  goal: "lose_fat",
  ambition: "balanced",
  startWeightKg: 92.4,
  goalWeightKg: 82,
  calorieTarget: 2240,
  proteinTargetG: 185,
  stepsTarget: 9000,
  trainingTargetPerWeek: 4,
  estimatedWeeks: 14,
};

/** Simple seeded PRNG so the 21-day history is identical on every run/build. */
function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 21 days of daily weigh-ins trending from 92.4kg to 89.8kg with realistic day-to-day noise. */
export function buildDemoWeightHistory(): WeightEntry[] {
  const rand = mulberry32(42);
  const days = 21;
  const start = DEMO_GOALS.startWeightKg;
  const end = 89.8;
  const drop = start - end;
  const today = new Date();

  return Array.from({ length: days }, (_, i) => {
    const base = start - drop * (i / (days - 1));
    const noise = i === 0 || i === days - 1 ? 0 : (rand() - 0.5) * 0.55;
    const date = new Date(today);
    date.setDate(date.getDate() - (days - 1 - i));
    return {
      id: `w${i}`,
      userId: DEMO_USER.id,
      date: date.toISOString().slice(0, 10),
      weightKg: Math.round((base + noise) * 10) / 10,
    };
  });
}

export const DEMO_MEAL_OPTIONS: Meal[] = [
  { id: "m1", name: "Chicken Bowl", icon: "🍗", kcal: 640, proteinG: 58, carbsG: 55, fatG: 22, prepMinutes: 15, tags: ["high-protein", "dinner"] },
  { id: "m2", name: "Skyr Power Plate", icon: "🥣", kcal: 480, proteinG: 55, carbsG: 38, fatG: 14, prepMinutes: 5, tags: ["high-protein", "breakfast", "quick"] },
  { id: "m3", name: "Lachs & Reis", icon: "🐟", kcal: 720, proteinG: 60, carbsG: 62, fatG: 26, prepMinutes: 20, tags: ["high-protein", "dinner"] },
];

export const DEMO_RECIPES: Meal[] = [
  ...DEMO_MEAL_OPTIONS,
  { id: "r1", name: "Low Cal Salatbowl", icon: "🥗", kcal: 310, proteinG: 28, prepMinutes: 10, tags: ["low-cal", "lunch", "quick"] },
  { id: "r2", name: "Protein Omelette", icon: "🍳", kcal: 390, proteinG: 34, prepMinutes: 8, tags: ["breakfast", "high-protein", "quick"] },
  { id: "r3", name: "Meal Prep Reisbowl", icon: "🍱", kcal: 560, proteinG: 44, prepMinutes: 25, tags: ["meal-prep", "lunch"] },
  { id: "r4", name: "Protein Snack Box", icon: "🍫", kcal: 190, proteinG: 22, prepMinutes: 2, tags: ["snack", "quick", "low-cal"] },
  { id: "r5", name: "Türkisches Hähnchen", icon: "🥘", kcal: 610, proteinG: 52, prepMinutes: 22, tags: ["dinner", "meal-prep"] },
];

export const RECIPE_FILTERS = [
  { id: "all", label: "Alle" },
  { id: "high-protein", label: "High Protein" },
  { id: "low-cal", label: "Low Calorie" },
  { id: "quick", label: "Schnell" },
  { id: "meal-prep", label: "Meal Prep" },
  { id: "breakfast", label: "Frühstück" },
  { id: "lunch", label: "Mittag" },
  { id: "dinner", label: "Abendessen" },
  { id: "snack", label: "Snack" },
] as const;

/** Today's fixed, already-logged meals. Numbers are chosen so remaining kcal/protein
 *  match the exact figures used in the product spec's own worked examples. */
export const DEMO_TODAY_FIXED_MEALS: Array<{ time: string; name: string; kcal: number; proteinG: number }> = [
  { time: "08:00", name: "Protein Porridge", kcal: 420, proteinG: 34 },
  { time: "12:30", name: "High Protein Bowl", kcal: 610, proteinG: 58 },
  { time: "16:30", name: "Protein Coffee", kcal: 390, proteinG: 40 },
];

export const DEMO_TODAY_STEPS = 7420;
export const DEMO_STREAK_DAYS = 12;

export const DEMO_WEEKLY_REVIEW = {
  weightTrendKg: -0.6,
  calorieAdherencePct: 91,
  proteinAdherencePct: 94,
  avgSteps: 8740,
  trainingCompleted: 4,
  trainingTarget: 4,
};

export const DEMO_HUNGER_RADAR = {
  risk: "high" as const,
  reasons: [
    "Bisher nur 71 g Protein bis zum frühen Nachmittag",
    "Schlaf unter deinem Schnitt",
    "Heute Trainingstag",
  ],
  recommendation: "Plane gegen 17:30 Uhr eine große, proteinreiche Mahlzeit ein.",
};
