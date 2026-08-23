import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import type { HungerRisk } from "@/lib/types";

const RISK_LABEL: Record<HungerRisk, string> = { low: "niedrig", medium: "mittel", high: "erhöht" };
const RISK_COLOR: Record<HungerRisk, string> = { low: "text-success", medium: "text-accent", high: "text-danger" };

export function HungerRadarCard({
  risk,
  reasons,
  recommendation,
  onSuggestMeal,
}: {
  risk: HungerRisk;
  reasons: string[];
  recommendation: string;
  onSuggestMeal?: () => void;
}) {
  const levels: HungerRisk[] = ["low", "medium", "high"];
  const activeIndex = levels.indexOf(risk);

  return (
    <Card>
      <CardTitle>Hunger Radar</CardTitle>
      <div className="mt-2 text-[15px] font-bold">
        Risiko heute Abend: <span className={RISK_COLOR[risk]}>{RISK_LABEL[risk]}</span>
      </div>
      <div className="mt-3.5 flex gap-1.5">
        {levels.map((level, i) => (
          <div
            key={level}
            className={cn(
              "h-2 flex-1 rounded-full bg-surface-2",
              i <= activeIndex && level === "low" && "bg-success",
              i <= activeIndex && level === "medium" && "bg-accent",
              i <= activeIndex && level === "high" && "bg-danger"
            )}
          />
        ))}
      </div>
      <div className="mt-3.5 flex flex-col gap-2">
        {reasons.map((reason) => (
          <div key={reason} className="flex gap-2 text-[13px] text-ink-muted before:content-['—'] before:text-ink-faint">
            {reason}
          </div>
        ))}
      </div>
      <div className="mt-3.5 text-[13.5px] text-ink-dim">Empfehlung: {recommendation}</div>
      {onSuggestMeal && (
        <Button variant="ghost" size="sm" className="mt-3" onClick={onSuggestMeal}>
          Mahlzeit vorschlagen
        </Button>
      )}
    </Card>
  );
}
