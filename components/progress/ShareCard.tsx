export function ShareCard({
  days,
  deltaKg,
  proteinPct,
  routinePct,
}: {
  days: number;
  deltaKg: number;
  proteinPct: number;
  routinePct: number;
}) {
  return (
    <div className="mx-auto flex aspect-[9/16] w-[220px] flex-col justify-between rounded-3xl border border-border-strong bg-[radial-gradient(140%_100%_at_20%_0%,rgba(231,163,62,0.22),#0a0b0d_60%),linear-gradient(180deg,#141518,#0a0b0d)] p-[26px_20px]">
      <div className="font-mono text-xs tracking-[0.1em] text-ink-muted">{days} TAGE</div>
      <div className="text-left">
        <div className="font-mono text-[40px] font-bold leading-none text-accent-strong">
          {deltaKg > 0 ? "+" : ""}
          {deltaKg.toLocaleString("de-DE", { maximumFractionDigits: 1 })} KG
        </div>
        <div className="mt-3.5 flex justify-between text-[11px] text-ink-dim">
          <span>
            Protein-Ziel
            <b className="mt-0.5 block font-mono text-[15px] text-ink">{proteinPct}%</b>
          </span>
          <span>
            Routinen
            <b className="mt-0.5 block font-mono text-[15px] text-ink">{routinePct}%</b>
          </span>
        </div>
      </div>
      <div className="font-display text-[13px] font-extrabold tracking-wide">
        WOLF <span className="text-accent">AI</span>
      </div>
    </div>
  );
}
