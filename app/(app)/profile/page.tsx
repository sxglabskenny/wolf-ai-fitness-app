"use client";

import Link from "next/link";
import { Card, CardTitle } from "@/components/ui/Card";
import { useAppStore } from "@/store/useAppStore";

export default function ProfilePage() {
  const user = useAppStore((s) => s.user);
  const goals = useAppStore((s) => s.goals);

  return (
    <>
      <div className="animate-rise text-[20px] font-extrabold">Profil</div>

      <Card className="flex items-center gap-3.5">
        <div className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-accent-strong to-accent text-[19px] font-extrabold text-[#1a1100]">
          {user.name[0]}
        </div>
        <div>
          <div className="text-[15.5px] font-bold">{user.name}</div>
          <div className="text-[12.5px] text-ink-muted">
            {user.age} Jahre · {user.heightCm} cm · Demo-Konto
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle>Aktueller Plan</CardTitle>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <Stat value={goals.calorieTarget.toLocaleString("de-DE")} label="kcal / Tag" />
          <Stat value={`${goals.proteinTargetG}g`} label="Protein" />
          <Stat value={goals.stepsTarget.toLocaleString("de-DE")} label="Schritte" />
          <Stat value={`${goals.trainingTargetPerWeek}×`} label="Training / Woche" />
        </div>
      </Card>

      <Card>
        <CardTitle>Datenschutz</CardTitle>
        <div className="mt-2 flex flex-col">
          <button className="flex items-center justify-between py-2.5 text-left text-[14px] text-ink-muted transition-colors hover:text-ink">
            Meine Daten exportieren <span>→</span>
          </button>
          <button className="flex items-center justify-between py-2.5 text-left text-[14px] text-ink-muted transition-colors hover:text-ink">
            Konto löschen <span>→</span>
          </button>
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-ink-faint">
          WOLF AI gibt Empfehlungen auf Basis deiner Daten — keine medizinischen Diagnosen, keine
          Heilversprechen. Deine Daten bleiben, was sie sind: deine.
        </p>
      </Card>

      <Card>
        <CardTitle>Mehr</CardTitle>
        <div className="mt-2 flex flex-col">
          <Link href="/why" className="flex items-center justify-between py-2.5 text-[14px] text-ink-muted transition-colors hover:text-ink">
            Warum WOLF AI? <span>→</span>
          </Link>
          <Link href="/pitch" className="flex items-center justify-between py-2.5 text-[14px] text-ink-muted transition-colors hover:text-ink">
            Pitch ansehen <span>→</span>
          </Link>
        </div>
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
