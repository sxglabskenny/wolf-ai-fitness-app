"use client";

import { useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";

const SCANNED_MEAL = { name: "Chicken Pasta", kcal: 720, proteinG: 51, carbsG: 82, fatG: 19 };
const OPTIMIZED_MEAL = { kcal: 550, proteinG: 58 };

export function FoodScannerSheet({
  open,
  onOpenChange,
  onLog,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLog: () => void;
}) {
  const [phase, setPhase] = useState<"idle" | "scanning" | "done">("idle");

  function reset(next: boolean) {
    onOpenChange(next);
    if (!next) setTimeout(() => setPhase("idle"), 200);
  }

  function runScan() {
    setPhase("scanning");
    setTimeout(() => setPhase("done"), 1100);
  }

  return (
    <Sheet open={open} onOpenChange={reset} title="Essen scannen">
      <div className="flex items-center gap-2">
        <div className="h-5 w-5 flex-none rounded-md bg-gradient-to-br from-accent-strong to-accent" />
        <div className="text-xs font-bold tracking-wide text-ink-muted">WOLF AI · ESSEN SCANNEN</div>
      </div>

      {phase === "idle" && (
        <>
          <div className="mt-3 flex h-[150px] items-center justify-center rounded-md bg-gradient-to-br from-surface-2 to-bg-elevated text-[44px]">
            🍝
          </div>
          <Button block className="mt-3.5" onClick={runScan}>
            Beispielbild analysieren
          </Button>
        </>
      )}

      {phase === "scanning" && (
        <div className="mt-4 flex items-center gap-2 text-[13px] text-ink-muted">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint [animation-delay:300ms]" />
          </span>
          WOLF AI analysiert dein Foto …
        </div>
      )}

      {phase === "done" && (
        <>
          <div className="mt-3 flex h-[130px] items-center justify-center rounded-md bg-gradient-to-br from-surface-2 to-bg-elevated text-[40px]">
            🍝
          </div>
          <div className="mt-3.5 text-[12.5px] font-bold uppercase tracking-wide text-ink-muted">
            Erkannte Mahlzeit
          </div>
          <div className="mt-1 text-[17px] font-bold">{SCANNED_MEAL.name}</div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {[
              [`${SCANNED_MEAL.kcal}`, "kcal"],
              [`${SCANNED_MEAL.proteinG}g`, "Protein"],
              [`${SCANNED_MEAL.carbsG}g`, "Carbs"],
              [`${SCANNED_MEAL.fatG}g`, "Fat"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-sm bg-surface-2 px-3.5 py-3">
                <div className="font-mono text-[17px] font-semibold">{value}</div>
                <div className="mt-0.5 text-[11.5px] text-ink-muted">{label}</div>
              </div>
            ))}
          </div>
          <div className="mt-3.5 rounded-md border border-border bg-surface p-4">
            <div className="text-[11.5px] font-bold uppercase tracking-wide text-accent-strong">
              Wolf Optimierung
            </div>
            <p className="mt-2 text-[13.5px] text-ink-dim">
              Mit zwei kleinen Änderungen könnten wir etwa 170 kcal sparen und gleichzeitig den
              Proteinanteil erhöhen: mehr Hähnchen, weniger Sahne in der Sauce.
            </p>
            <div className="mt-3 flex justify-between text-[13px]">
              <div>
                <div className="text-ink-faint">Vorher</div>
                <div className="font-mono">
                  {SCANNED_MEAL.kcal} kcal · {SCANNED_MEAL.proteinG}g P
                </div>
              </div>
              <div className="text-accent">→</div>
              <div>
                <div className="text-ink-faint">Nachher</div>
                <div className="font-mono text-success">
                  {OPTIMIZED_MEAL.kcal} kcal · {OPTIMIZED_MEAL.proteinG}g P
                </div>
              </div>
            </div>
          </div>
          <Button
            block
            className="mt-3.5"
            onClick={() => {
              onLog();
              reset(false);
            }}
          >
            Als Mahlzeit übernehmen
          </Button>
        </>
      )}
    </Sheet>
  );
}
