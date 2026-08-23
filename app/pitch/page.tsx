import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PhoneMock } from "@/components/marketing/PhoneMock";

const ROADMAP = [
  "WPF Integration",
  "Bestehende Community",
  "Recipe Library",
  "Wearables",
  "Apple Health",
  "Google Health Connect",
  "More-Produkte",
  "QR Product Scanner",
  "Personalisierte Produktempfehlungen",
  "Challenges",
  "Creator Content",
  "Push Coaching",
  "AI Weekly Review",
];

/** Internal / partner route — not linked from primary navigation, only from the landing footer and Profile. */
export default function PitchPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="mx-auto max-w-[820px] px-6 pb-32 pt-20">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-accent-strong">
          Internal · Product Pitch
        </div>
        <h1 className="mt-4 text-[clamp(32px,6vw,54px)] font-extrabold">WOLF AI</h1>
        <p className="mt-4 max-w-[560px] text-[17px] text-ink-muted">
          Vom Tracking zum intelligenten Coaching.
        </p>

        <Section kicker="Problem" title="Fitness-Apps sammeln Daten.">
          Nutzer müssen trotzdem selbst entscheiden, was sie damit anfangen. Kalorien, Protein,
          Schritte, Gewicht — alles wird erfasst, nichts wird eingeordnet.
        </Section>

        <Section kicker="Opportunity" title="Von Tracking zu Coaching.">
          Ein bestehendes Ernährungssystem kann durch personalisierte AI zu einem täglichen
          digitalen Coach werden — ohne dass der Nutzer selbst Ernährungswissenschaftler werden
          muss.
        </Section>

        <Section kicker="Solution" title="WOLF AI verbindet Plan, Verhalten, Fortschritt und AI.">
          <div className="mt-6 flex flex-wrap items-center gap-3.5 font-mono text-sm">
            {["Plan", "Verhalten", "Fortschritt", "AI"].map((item, i) => (
              <span key={item} className="flex items-center gap-3.5">
                {i > 0 && <span className="text-accent">+</span>}
                <span className="rounded-xl border border-border bg-surface px-4 py-2.5">{item}</span>
              </span>
            ))}
            <span className="text-accent">=</span>
            <span className="rounded-xl border border-accent-line bg-surface px-4 py-2.5 text-accent-strong">
              Next Best Action
            </span>
          </div>
          <div className="mt-9 max-w-[280px]">
            <PhoneMock />
          </div>
        </Section>

        <Section kicker="Business Potential · Roadmap" title="Potenzielle Erweiterungen">
          Als Ausbau-Möglichkeiten, nicht als bestehende Integrationen:
          <div className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-3">
            {ROADMAP.map((item) => (
              <div key={item} className="rounded-2xl border border-border bg-surface px-4 py-3.5 text-[13px] text-ink-dim">
                {item}
              </div>
            ))}
          </div>
        </Section>

        <div className="mt-22 text-center">
          <Button asChild>
            <Link href="/today">Produkt live ansehen</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function Section({ kicker, title, children }: { kicker: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mt-[88px]">
      <div className="font-mono text-xs uppercase tracking-[0.1em] text-ink-faint">{kicker}</div>
      <h2 className="mt-3 text-[26px] font-extrabold">{title}</h2>
      <div className="mt-3.5 max-w-[600px] text-[15.5px] leading-relaxed text-ink-dim">{children}</div>
    </div>
  );
}
