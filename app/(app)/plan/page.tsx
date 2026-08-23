"use client";

import { useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MealPlannerSheet } from "@/components/dashboard/MealPlannerSheet";
import { useAppStore, FIXED_MEALS } from "@/store/useAppStore";
import { DEMO_MEAL_OPTIONS, DEMO_RECIPES, RECIPE_FILTERS } from "@/lib/data/demo-data";
import { remainingKcal, remainingProteinG } from "@/lib/ai/nutrition";
import type { Meal } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export default function PlanPage() {
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [generated, setGenerated] = useState<Meal | null>(null);
  const [ingredients, setIngredients] = useState("");

  const goals = useAppStore((s) => s.goals);
  const dinner = useAppStore((s) => s.dinner);
  const applyMeal = useAppStore((s) => s.applyMeal);
  const recipeFilter = useAppStore((s) => s.recipeFilter);
  const setRecipeFilter = useAppStore((s) => s.setRecipeFilter);
  const calories = useAppStore((s) => s.todayCalories());
  const protein = useAppStore((s) => s.todayProtein());

  const meals = [...FIXED_MEALS.map((m) => ({ ...m, status: "done" as const })), dinner];
  const filteredRecipes =
    recipeFilter === "all" ? DEMO_RECIPES : DEMO_RECIPES.filter((r) => r.tags.includes(recipeFilter));

  function generateRecipe() {
    setGenerated({
      id: "generated",
      name: "Hähnchen-Reis-Bowl mit Skyr-Dip",
      icon: "🍗",
      kcal: 590,
      proteinG: 56,
      prepMinutes: 18,
      tags: ["high-protein"],
    });
  }

  return (
    <>
      <div className="animate-rise">
        <div className="text-[20px] font-extrabold">Dein Tag</div>
        <div className="mt-0.5 text-[13px] text-ink-muted">Flexibel — sag WOLF AI, wenn sich etwas ändert.</div>
      </div>

      <Card>
        <div className="flex flex-col">
          {meals.map((m, i) => (
            <div key={m.time} className={cn("flex gap-3.5 py-3.5", i < meals.length - 1 && "border-b border-border")}>
              <div className="w-11 flex-none pt-0.5 font-mono text-[13px] text-ink-muted">{m.time}</div>
              <div className="flex flex-none flex-col items-center">
                <div className={cn("mt-1 h-2 w-2 rounded-full border-2 border-border-strong bg-surface-2", m.status === "done" && "border-accent bg-accent")} />
                {i < meals.length - 1 && <div className="mt-1 w-[1.5px] flex-1 bg-border" />}
              </div>
              <div className="flex-1 pb-0.5">
                <div className="text-[14.5px] font-semibold">{m.name}</div>
                {m.kcal ? (
                  <div className="mt-0.5 font-mono text-xs text-ink-muted">
                    {m.kcal} kcal{m.proteinG ? ` · ${m.proteinG}g Protein` : ""}
                  </div>
                ) : (
                  <div className="mt-0.5 text-xs text-ink-faint">noch nicht geplant</div>
                )}
                <span
                  className={cn(
                    "mt-1.5 inline-block rounded-md bg-surface-2 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-ink-faint",
                    m.status === "planned" && "bg-accent-dim text-accent-strong"
                  )}
                >
                  {m.status === "done" ? "Erledigt" : m.status === "planned" ? "Geplant" : "Offen"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle>AI Meal Planner</CardTitle>
        <p className="mt-1.5 text-[13px] text-ink-muted">z. B. „Abendessen mit max. 650 kcal, min. 50g Protein“</p>
        <div className="mt-3 flex gap-2">
          <input
            placeholder="Was brauchst du?"
            className="flex-1 rounded-full border border-border-strong bg-surface px-4 py-3 text-[14px] text-ink outline-none focus-visible:border-accent"
          />
          <Button size="sm" onClick={() => setPlannerOpen(true)}>
            Los
          </Button>
        </div>
      </Card>

      <Card>
        <CardTitle>Rezepte</CardTitle>
        <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {RECIPE_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setRecipeFilter(f.id)}
              className={cn(
                "flex-none whitespace-nowrap rounded-full border border-border bg-surface px-3.5 py-2 text-[12.5px] font-semibold text-ink-muted transition-colors",
                recipeFilter === f.id && "border-accent bg-accent text-[#1a1100]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          {filteredRecipes.map((r) => (
            <div key={r.id} className="overflow-hidden rounded-md border border-border bg-surface">
              <div className="flex h-[88px] items-center justify-center bg-gradient-to-br from-surface-2 to-bg-elevated text-[26px]">
                {r.icon}
              </div>
              <div className="p-3">
                <div className="text-[13.5px] font-bold">{r.name}</div>
                <div className="mt-1.5 flex gap-2.5 font-mono text-[11.5px] text-ink-muted">
                  <span>{r.kcal} kcal</span>
                  <span>{r.proteinG}g P</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle>AI Rezept Generator</CardTitle>
        <p className="mt-1.5 text-[13px] text-ink-muted">Sag WOLF AI, was du zuhause hast.</p>
        <div className="mt-3 flex gap-2">
          <input
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="z. B. Hähnchen, Reis, Skyr"
            className="flex-1 rounded-full border border-border-strong bg-surface px-4 py-3 text-[14px] text-ink outline-none focus-visible:border-accent"
          />
          <Button size="sm" variant="ghost" onClick={generateRecipe}>
            Erstellen
          </Button>
        </div>
        {generated && (
          <div className="mt-3 rounded-md border border-border bg-surface p-4">
            <div className="text-[11.5px] font-bold uppercase tracking-wide text-accent-strong">
              Aus deinen Zutaten ({ingredients || "Hähnchen, Reis, Skyr"})
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">
                  {generated.icon} {generated.name}
                </div>
                <div className="mt-0.5 text-[11.5px] text-ink-muted">{generated.prepMinutes} Min · high protein</div>
              </div>
              <div className="text-right font-mono text-[13px]">
                <div>{generated.kcal} kcal</div>
                <div className="mt-0.5 text-[11.5px] text-success">{generated.proteinG}g Protein</div>
              </div>
            </div>
            <Button size="sm" className="mt-2.5" onClick={() => applyMeal({ name: generated.name, kcal: generated.kcal, proteinG: generated.proteinG })}>
              In meinen Tag übernehmen
            </Button>
          </div>
        )}
      </Card>

      <MealPlannerSheet
        open={plannerOpen}
        onOpenChange={setPlannerOpen}
        meals={DEMO_MEAL_OPTIONS}
        remainingKcal={remainingKcal({ calorieTarget: goals.calorieTarget, proteinTargetG: goals.proteinTargetG, consumedKcal: calories, consumedProteinG: protein })}
        remainingProteinG={remainingProteinG({ calorieTarget: goals.calorieTarget, proteinTargetG: goals.proteinTargetG, consumedKcal: calories, consumedProteinG: protein })}
        onApply={(meal) => {
          applyMeal({ name: meal.name, kcal: meal.kcal, proteinG: meal.proteinG });
          setPlannerOpen(false);
        }}
      />
    </>
  );
}
