import type { ReactNode } from "react";

export function NextBestActionCard({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-accent-line bg-gradient-to-br from-[#1c1408] to-surface p-[22px] shadow-[0_20px_44px_-22px_rgba(231,163,62,0.45)]">
      <div className="pointer-events-none absolute -right-[70px] -top-[90px] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(231,163,62,0.35),transparent_70%)] blur-[2px]" />
      <div className="relative flex items-center gap-[7px] text-[11.5px] font-bold uppercase tracking-[0.08em] text-accent-strong">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-strong shadow-[0_0_0_4px_rgba(231,163,62,0.25)]" />
        WOLF AI · Jetzt wichtig
      </div>
      <div className="relative mt-3 text-[16.5px] font-medium leading-relaxed">{children}</div>
      {actions && <div className="relative mt-[18px] flex gap-2.5">{actions}</div>}
    </div>
  );
}
