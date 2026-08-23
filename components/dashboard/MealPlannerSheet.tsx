"use client";

import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import type { Meal } from "@/lib/types";

export function MealPlannerSheet({
  open,
  onOpenChange,
  meals,
  remainingKcal,
  remainingProteinG,
  onApply,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  meals: Meal[];
  remainingKcal: number;
  remainingProteinG: number;
  onApply: (meal: Meal) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title="Mahlzeit planen">
      <div className="flex items-center gap-2">
        <div className="h-5 w-5 flex-none rounded-md bg-gradient-to-br from-accent-strong to-accent" />
        <div className="text-xs font-bold tracking-wide text-ink-muted">WOLF AI · MAHLZEIT PLANEN</div>
      </div>
      <div className="mt-2 rounded-[4px_18px_18px_18px] border border-border bg-surface p-4 text-[14.5px] leading-relaxed text-ink-dim">
        Du hast noch <b className="text-accent-strong">{remainingKcal} kcal</b> und{" "}
        <b className="text-accent-strong">{remainingProteinG} g Protein</b> übrig. Hier sind drei passende
        Optionen:
      </div>
      <div className="mt-3.5 flex flex-col gap-2.5">
        {meals.map((meal) => (
          <div key={meal.id} className="flex items-center gap-3 rounded-md border border-border bg-surface p-4">
            <div className="text-[26px]">{meal.icon}</div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{meal.name}</div>
              <div className="mt-0.5 text-[11.5px] text-ink-muted">{meal.prepMinutes} Min Zubereitung</div>
            </div>
            <div className="text-right font-mono text-[13px] text-ink-dim">
              <div>{meal.kcal} kcal</div>
              <div className="mt-0.5 text-[11.5px] text-success">{meal.proteinG}g Protein</div>
            </div>
            <Button size="sm" onClick={() => onApply(meal)}>
              Übernehmen
            </Button>
          </div>
        ))}
      </div>
      <Button variant="text" block className="mt-2" onClick={() => onOpenChange(false)}>
        Schließen
      </Button>
    </Sheet>
  );
}
