"use client";

import { BottomNav } from "@/components/nav/BottomNav";
import { Wordmark } from "@/components/nav/Wordmark";
import { useAppStore } from "@/store/useAppStore";

export default function AppShellLayout({ children }: { children: React.ReactNode }) {
  const streakDays = useAppStore((s) => s.streakDays);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-shell flex-col border-x border-border bg-gradient-to-b from-bg-elevated to-bg bg-[length:100%_240px] bg-no-repeat">
      <div className="flex items-center justify-between px-5 pb-1.5 pt-[18px]">
        <Wordmark compact />
        <div className="flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-2 px-3 py-[7px] text-[12.5px] font-semibold text-ink-dim">
          🔥 {streakDays} Tage auf Kurs
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-5 pb-[110px] pt-1.5">{children}</div>
      <BottomNav />
    </div>
  );
}
