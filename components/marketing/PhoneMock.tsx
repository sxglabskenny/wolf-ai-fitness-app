import { ScoreRing } from "@/components/ui/ScoreRing";

export function PhoneMock() {
  return (
    <div className="mx-auto w-[290px] rounded-[40px] border border-border-strong bg-gradient-to-br from-[#232629] to-[#111316] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
      <div className="flex aspect-[9/19.5] flex-col gap-3 overflow-hidden rounded-[30px] bg-bg p-4">
        <div className="mx-auto mb-1 h-[5px] w-[70px] rounded-lg bg-[#2a2d31]" />
        <div className="text-[11px] text-ink-muted">Guten Morgen, Kenny.</div>

        <div className="flex items-center gap-3.5 rounded-lg border border-accent-line bg-[radial-gradient(140%_130%_at_15%_0%,rgba(231,163,62,0.16),#16181c_55%)] p-4">
          <ScoreRing score={84} size={56} />
          <div>
            <div className="text-[13.5px] font-bold">Sehr guter Tag</div>
            <div className="text-[11px] text-ink-muted">Today Score</div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-accent-line bg-gradient-to-br from-[#1c1408] to-surface p-3.5">
          <div className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-wide text-accent-strong">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-strong" />
            WOLF AI · Jetzt wichtig
          </div>
          <div className="mt-2 text-[12.5px] leading-snug">
            Dir fehlen noch 53 g Protein. Plane deine nächste Mahlzeit proteinreich.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-sm border border-border bg-surface p-2.5">
            <div className="text-[9px] font-bold uppercase text-ink-muted">Kalorien</div>
            <div className="mt-1 font-mono text-[15px] font-semibold">
              1.420<span className="text-ink-muted"> /2.240</span>
            </div>
          </div>
          <div className="rounded-sm border border-border bg-surface p-2.5">
            <div className="text-[9px] font-bold uppercase text-ink-muted">Protein</div>
            <div className="mt-1 font-mono text-[15px] font-semibold">
              132<span className="text-ink-muted"> /185g</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
