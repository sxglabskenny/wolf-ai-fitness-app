"use client";

import { useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CoachCardView } from "@/components/coach/CoachCardView";
import { FoodScannerSheet } from "@/components/coach/FoodScannerSheet";
import { useAppStore } from "@/store/useAppStore";
import { getCoachReply } from "@/lib/ai/coach";
import { DEMO_GOALS, DEMO_MEAL_OPTIONS, DEMO_WEEKLY_REVIEW } from "@/lib/data/demo-data";
import { remainingKcal, remainingProteinG } from "@/lib/ai/nutrition";
import type { CoachMessage } from "@/lib/types";

const QUICK_ACTIONS = [
  "Was soll ich heute essen?",
  "Ich habe Hunger.",
  "Ich gehe Pizza essen.",
  "Gewicht stagniert.",
  "Was fehlt mir heute?",
  "Analysiere meine Woche.",
];

export default function CoachPage() {
  const [scannerOpen, setScannerOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const chat = useAppStore((s) => s.chat);
  const pushChatMessage = useAppStore((s) => s.pushChatMessage);
  const applyMeal = useAppStore((s) => s.applyMeal);
  const applyPizzaPlan = useAppStore((s) => s.applyPizzaPlan);
  const increaseStepsTarget = useAppStore((s) => s.increaseStepsTarget);
  const goals = useAppStore((s) => s.goals);
  const steps = useAppStore((s) => s.steps);
  const weightHistory = useAppStore((s) => s.weightHistory);
  const calories = useAppStore((s) => s.todayCalories());
  const protein = useAppStore((s) => s.todayProtein());

  async function send(text: string) {
    if (!text.trim() || pending) return;
    setInput("");
    pushChatMessage({ id: crypto.randomUUID(), role: "user", text, createdAt: new Date().toISOString() });
    setPending(true);
    scrollDown();

    const reply = await getCoachReply(text, {
      remainingKcal: remainingKcal({
        calorieTarget: goals.calorieTarget,
        proteinTargetG: goals.proteinTargetG,
        consumedKcal: calories,
        consumedProteinG: protein,
      }),
      remainingProteinG: remainingProteinG({
        calorieTarget: goals.calorieTarget,
        proteinTargetG: goals.proteinTargetG,
        consumedKcal: calories,
        consumedProteinG: protein,
      }),
      stepsTarget: goals.stepsTarget,
      currentSteps: steps,
      mealOptions: DEMO_MEAL_OPTIONS,
      weightHistory,
      adherence: {
        calorieAdherencePct: DEMO_WEEKLY_REVIEW.calorieAdherencePct,
        proteinAdherencePct: DEMO_WEEKLY_REVIEW.proteinAdherencePct,
      },
    });

    pushChatMessage({
      id: crypto.randomUUID(),
      role: "assistant",
      text: reply.text,
      createdAt: new Date().toISOString(),
      card: reply.card,
    });
    setPending(false);
    scrollDown();
  }

  function scrollDown() {
    requestAnimationFrame(() => listRef.current?.scrollIntoView({ block: "end", behavior: "smooth" }));
  }

  function handleCardApplyMeal(meal: { name: string; kcal: number; proteinG: number }) {
    applyMeal(meal);
  }

  function handleReplanDay() {
    applyPizzaPlan();
  }

  return (
    <>
      <div className="animate-rise text-[20px] font-extrabold">Frag WOLF AI</div>

      <div className="flex flex-wrap gap-2">
        {QUICK_ACTIONS.map((q) => (
          <button
            key={q}
            onClick={() => send(q)}
            className="rounded-full border border-border bg-surface px-3.5 py-2 text-[13px] text-ink-dim transition-colors hover:border-accent-line hover:text-ink"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-3.5" ref={listRef}>
        {chat.length === 0 && (
          <Card className="pt-2.5 text-center">
            <h4 className="mb-2 text-[15.5px] font-semibold">Frag WOLF AI</h4>
            <p className="text-[13.5px] text-ink-muted">
              Stell eine Frage oder wähle einen Vorschlag — die AI kennt deinen Tag, deinen Plan und
              deinen Fortschritt.
            </p>
          </Card>
        )}
        {chat.map((m) => (
          <ChatBubble key={m.id} message={m} onApplyMeal={handleCardApplyMeal} onReplanDay={handleReplanDay} />
        ))}
        {pending && (
          <div className="flex gap-1 self-start px-1 py-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint [animation-delay:300ms]" />
          </div>
        )}
      </div>

      <Button variant="ghost" size="sm" block onClick={() => setScannerOpen(true)}>
        📷 Essen scannen
      </Button>

      <form
        className="sticky bottom-[86px] flex gap-2 bg-gradient-to-t from-bg to-transparent pt-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Schreib WOLF AI …"
          className="flex-1 rounded-full border border-border-strong bg-surface px-[18px] py-[13px] text-[14.5px] text-ink outline-none focus-visible:border-accent"
        />
        <button
          type="submit"
          aria-label="Senden"
          className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1100" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>

      <FoodScannerSheet
        open={scannerOpen}
        onOpenChange={setScannerOpen}
        onLog={() => applyMeal({ name: "Chicken Pasta", kcal: 550, proteinG: 58 })}
      />
    </>
  );
}

function ChatBubble({
  message,
  onApplyMeal,
  onReplanDay,
}: {
  message: CoachMessage;
  onApplyMeal: (meal: { name: string; kcal: number; proteinG: number }) => void;
  onReplanDay: () => void;
}) {
  if (message.role === "user") {
    return (
      <div className="animate-rise ml-auto max-w-[86%] rounded-[18px_18px_4px_18px] bg-surface-2 px-4 py-3 text-[14.5px]">
        {message.text}
      </div>
    );
  }

  return (
    <div className="animate-rise max-w-full">
      <div className="mb-2 flex items-center gap-2">
        <div className="h-5 w-5 flex-none rounded-md bg-gradient-to-br from-accent-strong to-accent" />
        <div className="text-xs font-bold tracking-wide text-ink-muted">WOLF AI</div>
      </div>
      <div className="rounded-[4px_18px_18px_18px] border border-border bg-surface p-[15px_17px] text-[14.5px] leading-relaxed text-ink-dim">
        {message.text}
      </div>
      {message.card && (
        <CoachCardView card={message.card} onApplyMeal={onApplyMeal} onReplanDay={onReplanDay} />
      )}
    </div>
  );
}
