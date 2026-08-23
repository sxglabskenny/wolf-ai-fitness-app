"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { CountUp } from "@/components/ui/CountUp";
import { NextBestActionCard } from "@/components/dashboard/NextBestActionCard";
import { HungerRadarCard } from "@/components/dashboard/HungerRadarCard";
import { MealPlannerSheet } from "@/components/dashboard/MealPlannerSheet";
import { useAppStore } from "@/store/useAppStore";
import { DEMO_HUNGER_RADAR, DEMO_MEAL_OPTIONS } from "@/lib/data/demo-data";
import { remainingKcal, remainingProteinG, scoreLabel } from "@/lib/ai/nutrition";
import type { Meal } from "@/lib/types";

export default function TodayPage() {
  const [plannerOpen, setPlannerOpen] = useState(false);
  const goals = useAppStore((s) => s.goals);
  const steps = useAppStore((s) => s.steps);
  const pizzaMode = useAppStore((s) => s.pizzaMode);
  const applyMeal = useAppStore((s) => s.applyMeal);
  const calories = useAppStore((s) => s.todayCalories());
  const protein = useAppStore((s) => s.todayProtein());
  const score = useAppStore((s) => s.todayScore());

  const remKcal = remainingKcal({
    calorieTarget: goals.calorieTarget,
    proteinTargetG: goals.proteinTargetG,
    consumedKcal: calories,
    consumedProteinG: protein,
  });
  const remProtein = remainingProteinG({
    calorieTarget: goals.calorieTarget,
    proteinTargetG: goals.proteinTargetG,
    consumedKcal: calories,
    consumedProteinG: protein,
  });

  const nbaText = useMemo(() => {
    if (pizzaMode)
      return (
        <>
          Dein Abend ist geplant: <b>900 kcal für Pizza</b> reserviert. Achte bei den Toppings nach
          Möglichkeit auf etwas Protein.
        </>
      );
    if (remProtein > 0)
      return (
        <>
          Dir fehlen heute noch etwa <b>{remProtein} g Protein</b>. Plane deine nächste Mahlzeit
          proteinreich und du bleibst optimal auf Kurs.
        </>
      );
    return <>Heute bist du auf Kurs. Kein Grund, deinen Plan anzupassen.</>;
  }, [pizzaMode, remProtein]);

  function handleApply(meal: Meal) {
    applyMeal({ name: meal.name, kcal: meal.kcal, proteinG: meal.proteinG });
    setPlannerOpen(false);
  }

  return (
    <>
      <div>
        <div className="animate-rise text-[13px] text-ink-muted">Guten Morgen, Kenny.</div>
        <div className="animate-rise mt-0.5 text-[23px] font-extrabold">Heute zählt nicht Perfektion.</div>
        <div className="mt-0.5 text-[13.5px] text-ink-muted">Nur die nächste gute Entscheidung.</div>
      </div>

      <div className="flex items-center gap-5 rounded-lg border border-accent-line bg-[radial-gradient(140%_130%_at_15%_0%,rgba(231,163,62,0.16),#16181c_55%)] p-[26px_22px]">
        <ScoreRing score={score} />
        <div>
          <div className="text-[17px] font-bold">{scoreLabel(score)}</div>
          <div className="mt-1 text-[13.5px] text-ink-muted">
            Today Score · Ernährung, Protein, Schritte, Routine
          </div>
        </div>
      </div>

      <NextBestActionCard
        actions={
          pizzaMode ? (
            <span className="inline-block rounded-md bg-accent-dim px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide text-accent-strong">
              🍕 Pizza-Abend geplant
            </span>
          ) : remProtein > 0 ? (
            <>
              <Button size="sm" onClick={() => setPlannerOpen(true)}>
                Mahlzeit planen
              </Button>
              <Button size="sm" variant="ghost" asChild>
                <Link href="/coach">Andere Option</Link>
              </Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" asChild>
              <Link href="/progress">Wochenüberblick ansehen</Link>
            </Button>
          )
        }
      >
        {nbaText}
      </NextBestActionCard>

      <div className="grid grid-cols-2 gap-3">
        <Card className="col-span-2">
          <CardTitle>Kalorien</CardTitle>
          <div className="mt-2.5 font-mono text-[22px] font-semibold">
            <CountUp value={calories} /> <span className="text-[15px] font-medium text-ink-muted">von {goals.calorieTarget.toLocaleString("de-DE")} kcal</span>
          </div>
          <div className="mt-1.5 text-xs text-ink-muted">
            {remKcal >= 0 ? `${remKcal.toLocaleString("de-DE")} kcal übrig` : `${Math.abs(remKcal).toLocaleString("de-DE")} kcal über Budget · geplanter Flex-Tag`}
          </div>
          <ProgressBar value={(calories / goals.calorieTarget) * 100} />
        </Card>
        <Card>
          <CardTitle>Protein</CardTitle>
          <div className="mt-2.5 font-mono text-[22px] font-semibold">
            {protein}
            <span className="text-[15px] font-medium text-ink-muted">/{goals.proteinTargetG}g</span>
          </div>
          <ProgressBar value={(protein / goals.proteinTargetG) * 100} colorClassName="from-success to-[#a8dfc0]" />
        </Card>
        <Card>
          <CardTitle>Schritte</CardTitle>
          <div className="mt-2.5 font-mono text-[22px] font-semibold">
            {steps.toLocaleString("de-DE")}
            <span className="text-[15px] font-medium text-ink-muted">/{goals.stepsTarget.toLocaleString("de-DE")}</span>
          </div>
          <ProgressBar value={(steps / goals.stepsTarget) * 100} colorClassName="from-[#6ea8d8] to-[#9ec8ea]" />
        </Card>
      </div>

      <HungerRadarCard
        risk={DEMO_HUNGER_RADAR.risk}
        reasons={DEMO_HUNGER_RADAR.reasons}
        recommendation={DEMO_HUNGER_RADAR.recommendation}
        onSuggestMeal={() => setPlannerOpen(true)}
      />

      <MealPlannerSheet
        open={plannerOpen}
        onOpenChange={setPlannerOpen}
        meals={DEMO_MEAL_OPTIONS}
        remainingKcal={remKcal}
        remainingProteinG={remProtein}
        onApply={handleApply}
      />
    </>
  );
}
