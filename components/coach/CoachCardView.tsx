import { Button } from "@/components/ui/Button";
import type { CoachCard } from "@/lib/types";

export function CoachCardView({ card, onApplyMeal, onReplanDay }: {
  card: CoachCard;
  onApplyMeal?: (meal: { name: string; kcal: number; proteinG: number }) => void;
  onReplanDay?: () => void;
}) {
  if (card.type === "meal_options") {
    return (
      <div className="mt-2 flex flex-col gap-2.5">
        {card.meals.map((meal) => (
          <div key={meal.id} className="rounded-md border border-border bg-surface p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{meal.name}</div>
                <div className="mt-0.5 text-[11.5px] text-ink-muted">{meal.prepMinutes} Min</div>
              </div>
              <div className="text-right font-mono text-[13px]">
                <div>{meal.kcal} kcal</div>
                <div className="mt-0.5 text-[11.5px] text-success">{meal.proteinG}g Protein</div>
              </div>
            </div>
            {onApplyMeal && (
              <Button
                size="sm"
                className="mt-2.5"
                onClick={() => onApplyMeal({ name: meal.name, kcal: meal.kcal, proteinG: meal.proteinG })}
              >
                In meinen Tag übernehmen
              </Button>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (card.type === "day_replan") {
    return (
      <div className="mt-2 rounded-md border border-border bg-surface p-4">
        <div className="text-[11.5px] font-bold uppercase tracking-wide text-accent-strong">
          Für heute Abend reserviert
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">{card.label}</div>
            <div className="mt-0.5 text-[11.5px] text-ink-muted">19:30 · flexibel</div>
          </div>
          <div className="font-mono text-[13px]">ca. {card.reservedKcal} kcal</div>
        </div>
        {onReplanDay && (
          <Button size="sm" className="mt-2.5" onClick={onReplanDay}>
            Tag automatisch umplanen
          </Button>
        )}
      </div>
    );
  }

  if (card.type === "decision") {
    return (
      <div className="mt-2 rounded-md border border-border bg-surface p-4">
        <div className="text-[11.5px] font-bold uppercase tracking-wide text-accent-strong">Warum?</div>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-dim">{card.decision}</p>
        <div className="mt-2 flex flex-col gap-1.5">
          {card.reasons.map((reason) => (
            <div key={reason} className="text-[13px] text-ink-dim">
              — {reason}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // scan_result
  return (
    <div className="mt-2 rounded-md border border-border bg-surface p-4">
      <div className="text-[11.5px] font-bold uppercase tracking-wide text-accent-strong">Wolf Optimierung</div>
      <div className="mt-2 flex justify-between text-[13px]">
        <div>
          <div className="text-ink-faint">Vorher</div>
          <div className="font-mono">
            {card.meal.kcal} kcal · {card.meal.proteinG}g P
          </div>
        </div>
        <div className="text-accent">→</div>
        <div>
          <div className="text-ink-faint">Nachher</div>
          <div className="font-mono text-success">
            {card.optimizedMeal.kcal} kcal · {card.optimizedMeal.proteinG}g P
          </div>
        </div>
      </div>
    </div>
  );
}
