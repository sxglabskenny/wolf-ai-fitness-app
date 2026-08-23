"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { buildPersonalPlan, type OnboardingInput } from "@/lib/ai/nutrition";
import type { Ambition, Goal, Sex } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

type Answers = Partial<{
  goal: Goal;
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  goalWeightKg: number;
  activityLevel: OnboardingInput["activityLevel"];
  ambition: Ambition;
}>;

type StepKind = "choice" | "form" | "slider";
interface Step {
  key: keyof Answers | "biometrics" | "weights" | "hunger";
  question: string;
  kind: StepKind;
}

const STEPS: Step[] = [
  { key: "goal", question: "Was ist dein Ziel?", kind: "choice" },
  { key: "biometrics", question: "Erzähl uns von dir.", kind: "form" },
  { key: "weights", question: "Aktuelles & Zielgewicht.", kind: "form" },
  { key: "activityLevel", question: "Wie aktiv ist dein Alltag?", kind: "choice" },
  { key: "ambition", question: "Wie aggressiv möchtest du dein Ziel verfolgen?", kind: "choice" },
];

const ANALYSIS_LINES = [
  "Energiebedarf berechnen",
  "Realistisches Defizit ermitteln",
  "Proteinbedarf bestimmen",
  "Zielgeschwindigkeit kalibrieren",
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [phase, setPhase] = useState<"wizard" | "analyzing" | "result">("wizard");
  const [analysisIndex, setAnalysisIndex] = useState(0);

  const plan = useMemo(() => {
    if (phase !== "result") return null;
    const input: OnboardingInput = {
      sex: answers.sex ?? "male",
      age: answers.age ?? 33,
      heightCm: answers.heightCm ?? 182,
      weightKg: answers.weightKg ?? 92.4,
      goal: answers.goal ?? "lose_fat",
      ambition: answers.ambition ?? "balanced",
      activityLevel: answers.activityLevel ?? "moderate",
    };
    return { input, result: buildPersonalPlan(input, answers.goalWeightKg ?? 82) };
  }, [phase, answers]);

  function finishWizard() {
    setPhase("analyzing");
    ANALYSIS_LINES.forEach((_, i) => {
      setTimeout(() => setAnalysisIndex(i + 1), i * 420 + 280);
    });
    setTimeout(() => setPhase("result"), ANALYSIS_LINES.length * 420 + 900);
  }

  if (phase === "analyzing") {
    return (
      <div className="mx-auto max-w-[440px] px-5 pt-28 text-center">
        <div className="mx-auto h-[76px] w-[76px] animate-spin rounded-full border-[3px] border-surface-2 border-t-accent" />
        <div className="mt-[26px] text-[19px] font-bold">WOLF AI erstellt deinen<br />persönlichen Plan …</div>
        <div className="mx-auto mt-[30px] flex max-w-[320px] flex-col gap-3.5 text-left">
          {ANALYSIS_LINES.map((line, i) => (
            <div
              key={line}
              className={cn(
                "flex items-center gap-3 text-[14.5px] text-ink-faint transition-colors",
                i < analysisIndex && "text-ink"
              )}
            >
              <span
                className={cn(
                  "flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-surface-2 text-[11px]",
                  i < analysisIndex && "bg-success text-[#08150d]"
                )}
              >
                {i < analysisIndex ? "✓" : ""}
              </span>
              {line}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (phase === "result" && plan) {
    const { result } = plan;
    const goalWeight = answers.goalWeightKg ?? 82;
    return (
      <div className="mx-auto max-w-[440px] px-5 pt-6">
        <div className="text-center">
          <div className="text-[13px] text-ink-muted">Dein persönlicher Plan</div>
          <h2 className="mt-2 text-[30px] font-extrabold">Dein Weg zu {goalWeight} kg</h2>
          <div className="mt-[26px] flex items-center justify-center gap-[18px]">
            <div className="text-center">
              <div className="font-mono text-2xl font-semibold">{answers.weightKg ?? 92.4}</div>
              <div className="mt-1 text-xs text-ink-muted">Aktuell</div>
            </div>
            <div className="text-xl text-accent">→</div>
            <div className="text-center">
              <div className="font-mono text-2xl font-semibold">{goalWeight}</div>
              <div className="mt-1 text-xs text-ink-muted">Ziel</div>
            </div>
          </div>
          <div className="mt-2.5 text-[13px] text-ink-muted">
            Geschätzte Dauer: <b className="text-ink">{result.estimatedWeeks} Wochen</b>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <PlanStat value={result.calorieTarget.toLocaleString("de-DE")} label="kcal / Tag" />
          <PlanStat value={`${result.proteinTargetG} g`} label="Protein" />
          <PlanStat value="9.000" label="Schritte" />
          <PlanStat value="4× / Woche" label="Training" />
        </div>

        <div className="mt-[26px] rounded-md border border-border bg-surface p-[18px_20px]">
          <div className="text-[12.5px] font-bold uppercase tracking-wide text-ink-muted">Deine Strategie</div>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-dim">
            Wir starten mit einem moderaten Defizit, hoher Proteinzufuhr und deinem aktuellen
            Trainingsvolumen. Dein Plan wird anhand deines tatsächlichen Fortschritts automatisch
            angepasst — nicht anhand starrer Regeln.
          </p>
        </div>

        <Button block className="mt-[26px] mb-10" asChild>
          <Link href="/today">Plan starten</Link>
        </Button>
      </div>
    );
  }

  const current = STEPS[step]!;
  const pct = Math.round((step / STEPS.length) * 100);

  return (
    <div className="mx-auto max-w-[440px] px-5 pt-6">
      <div className="h-1 overflow-hidden rounded-lg bg-surface-2">
        <div className="h-full rounded-lg bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-3 text-[12.5px] text-ink-muted">
        Schritt {step + 1} von {STEPS.length}
      </div>
      <div className="mt-2.5 text-[25px] font-extrabold">{current.question}</div>

      <StepBody
        step={current}
        answers={answers}
        onChange={(patch) => setAnswers((a) => ({ ...a, ...patch }))}
      />

      <div className="mt-[34px] flex gap-2.5 pb-10">
        {step > 0 && (
          <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
            Zurück
          </Button>
        )}
        <Button
          block
          onClick={() => (step === STEPS.length - 1 ? finishWizard() : setStep((s) => s + 1))}
        >
          {step === STEPS.length - 1 ? "Plan erstellen" : "Weiter"}
        </Button>
      </div>
    </div>
  );
}

function PlanStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-md border border-border bg-surface p-4 text-center">
      <div className="font-mono text-[21px] font-semibold text-accent-strong">{value}</div>
      <div className="mt-1 text-xs text-ink-muted">{label}</div>
    </div>
  );
}

function StepBody({
  step,
  answers,
  onChange,
}: {
  step: Step;
  answers: Answers;
  onChange: (patch: Answers) => void;
}) {
  if (step.key === "goal") {
    const options: Array<{ value: Goal; label: string }> = [
      { value: "lose_fat", label: "Fett verlieren" },
      { value: "build_muscle", label: "Muskeln aufbauen" },
      { value: "maintain", label: "Gewicht halten" },
    ];
    return (
      <div className="mt-[26px] flex flex-col gap-2.5">
        {options.map((o) => (
          <ChoiceButton key={o.value} selected={answers.goal === o.value} onClick={() => onChange({ goal: o.value })}>
            {o.label}
          </ChoiceButton>
        ))}
      </div>
    );
  }

  if (step.key === "activityLevel") {
    const options: Array<{ value: OnboardingInput["activityLevel"]; label: string }> = [
      { value: "sedentary", label: "Überwiegend sitzend" },
      { value: "moderate", label: "Gelegentlich aktiv" },
      { value: "active", label: "Sehr aktiv" },
    ];
    return (
      <div className="mt-[26px] flex flex-col gap-2.5">
        {options.map((o) => (
          <ChoiceButton key={o.value} selected={answers.activityLevel === o.value} onClick={() => onChange({ activityLevel: o.value })}>
            {o.label}
          </ChoiceButton>
        ))}
      </div>
    );
  }

  if (step.key === "ambition") {
    const options: Array<{ value: Ambition; label: string }> = [
      { value: "relaxed", label: "Entspannt" },
      { value: "balanced", label: "Ausgewogen" },
      { value: "ambitious", label: "Ambitioniert" },
    ];
    return (
      <div className="mt-[26px] flex flex-col gap-2.5">
        {options.map((o) => (
          <ChoiceButton key={o.value} selected={answers.ambition === o.value} onClick={() => onChange({ ambition: o.value })}>
            {o.label}
          </ChoiceButton>
        ))}
      </div>
    );
  }

  if (step.key === "biometrics") {
    return (
      <div className="mt-[22px] flex flex-col gap-[22px]">
        <Field label="Geschlecht">
          <select
            className="mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3.5 font-mono text-[16px] text-ink outline-none focus-visible:border-accent"
            value={answers.sex ?? ""}
            onChange={(e) => onChange({ sex: e.target.value as Sex })}
          >
            <option value="">Auswählen</option>
            <option value="male">Männlich</option>
            <option value="female">Weiblich</option>
            <option value="diverse">Divers</option>
          </select>
        </Field>
        <Field label="Alter">
          <input
            type="number"
            placeholder="33"
            className="mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3.5 font-mono text-[16px] text-ink outline-none focus-visible:border-accent"
            value={answers.age ?? ""}
            onChange={(e) => onChange({ age: Number(e.target.value) })}
          />
        </Field>
        <Field label="Größe (cm)">
          <input
            type="number"
            placeholder="182"
            className="mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3.5 font-mono text-[16px] text-ink outline-none focus-visible:border-accent"
            value={answers.heightCm ?? ""}
            onChange={(e) => onChange({ heightCm: Number(e.target.value) })}
          />
        </Field>
      </div>
    );
  }

  // weights
  return (
    <div className="mt-[22px] flex flex-col gap-[22px]">
      <Field label="Aktuelles Gewicht (kg)">
        <input
          type="number"
          placeholder="92.4"
          className="mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3.5 font-mono text-[16px] text-ink outline-none focus-visible:border-accent"
          value={answers.weightKg ?? ""}
          onChange={(e) => onChange({ weightKg: Number(e.target.value) })}
        />
      </Field>
      <Field label="Zielgewicht (kg)">
        <input
          type="number"
          placeholder="82"
          className="mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3.5 font-mono text-[16px] text-ink outline-none focus-visible:border-accent"
          value={answers.goalWeightKg ?? ""}
          onChange={(e) => onChange({ goalWeightKg: Number(e.target.value) })}
        />
      </Field>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[12.5px] font-semibold text-ink-muted">{label}</span>
      {children}
    </label>
  );
}

function ChoiceButton({
  selected,
  onClick,
  children,
}: {
  selected?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center justify-between rounded-md border border-border bg-surface px-[18px] py-4 text-left text-[15px] font-semibold text-ink transition-all hover:border-border-strong hover:bg-surface-2",
        selected && "border-accent bg-accent-dim text-accent-strong"
      )}
    >
      {children}
      <span>{selected ? "✓" : "→"}</span>
    </button>
  );
}
