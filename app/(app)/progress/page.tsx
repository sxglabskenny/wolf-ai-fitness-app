"use client";

import { useState } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { WeightChart } from "@/components/progress/WeightChart";
import { ShareCard } from "@/components/progress/ShareCard";
import { useAppStore } from "@/store/useAppStore";
import { DEMO_WEEKLY_REVIEW } from "@/lib/data/demo-data";
import { decidePlanAction } from "@/lib/ai/decision-engine";

export default function ProgressPage() {
  const [whyOpen, setWhyOpen] = useState(false);
  const [exported, setExported] = useState(false);
  const goals = useAppStore((s) => s.goals);
  const weightHistory = useAppStore((s) => s.weightHistory);

  const currentWeight = weightHistory[weightHistory.length - 1]?.weightKg ?? goals.startWeightKg;
  const delta = Math.round((currentWeight - goals.startWeightKg) * 10) / 10;

  const review = decidePlanAction(weightHistory, {
    calorieAdherencePct: DEMO_WEEKLY_REVIEW.calorieAdherencePct,
    proteinAdherencePct: DEMO_WEEKLY_REVIEW.proteinAdherencePct,
  });

  return (
    <>
      <div className="animate-rise text-[20px] font-extrabold">Fortschritt</div>

      <Card>
        <CardTitle>Gewicht</CardTitle>
        <div className="mt-2 flex flex-wrap items-baseline gap-3.5">
          <div className="font-mono text-[34px] font-semibold">{currentWeight} kg</div>
          <div className="rounded-full bg-success-dim px-2.5 py-1 text-[14.5px] font-bold text-success">
            {delta} kg
          </div>
        </div>
        <div className="mt-0.5 text-[12.5px] text-ink-muted">Letzte 21 Tage · geglätteter Trend</div>
        <WeightChart entries={weightHistory} />
      </Card>

      <Card>
        <CardTitle>Deine Woche</CardTitle>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <Stat value={`${DEMO_WEEKLY_REVIEW.weightTrendKg} kg`} label="Gewichtstrend" />
          <Stat value={`${DEMO_WEEKLY_REVIEW.calorieAdherencePct}%`} label="Kalorien-Adhärenz" />
          <Stat value={`${DEMO_WEEKLY_REVIEW.proteinAdherencePct}%`} label="Protein" />
          <Stat value={`${DEMO_WEEKLY_REVIEW.trainingCompleted} / ${DEMO_WEEKLY_REVIEW.trainingTarget}`} label="Training" />
        </div>

        <div className="mt-3.5 rounded-md border border-border bg-surface p-4">
          <div className="text-[11.5px] font-bold uppercase tracking-wide text-accent-strong">
            WOLF AI Analyse
          </div>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink-dim">{review.headline}</p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-success-dim px-3 py-1.5 text-[12.5px] font-bold text-success">
            ✓ Plan unverändert lassen
          </div>
          <button
            onClick={() => setWhyOpen((v) => !v)}
            className="mt-3 flex items-center gap-1 text-[13px] font-semibold text-accent-strong"
          >
            Warum? <span>{whyOpen ? "▴" : "▾"}</span>
          </button>
          {whyOpen && (
            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
              {review.reasons.map((r) => (
                <div key={r} className="flex gap-2 text-[13px] text-ink-dim before:font-bold before:text-success before:content-['✓']">
                  {r}
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      <Card className="text-center">
        <CardTitle className="text-left">Fortschritt teilen</CardTitle>
        <div className="mt-4">
          <ShareCard days={21} deltaKg={delta} proteinPct={94} routinePct={87} />
        </div>
        <Button size="sm" className="mt-4" onClick={() => setExported(true)}>
          {exported ? "Story exportiert ✓" : "Als Story exportieren"}
        </Button>
      </Card>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-sm bg-surface-2 px-3.5 py-3">
      <div className="font-mono text-[17px] font-semibold">{value}</div>
      <div className="mt-0.5 text-[11.5px] text-ink-muted">{label}</div>
    </div>
  );
}
