import Link from "next/link";
import { Wordmark } from "@/components/nav/Wordmark";
import { Button } from "@/components/ui/Button";
import { PhoneMock } from "@/components/marketing/PhoneMock";

const STEPS = [
  { n: "01", title: "Verstehen.", desc: "WOLF AI analysiert deinen Alltag — Ernährung, Aktivität, Schlaf, Fortschritt." },
  { n: "02", title: "Entscheiden.", desc: "Die AI erkennt deine wichtigste nächste Aktion — nicht hundert Optionen." },
  { n: "03", title: "Anpassen.", desc: "Dein Plan verändert sich automatisch mit deinem echten Fortschritt." },
];

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-[1120px]">
      <div className="flex items-center justify-between px-5 py-5 md:px-16">
        <Wordmark />
        <div className="flex gap-7 text-sm text-ink-muted">
          <Link href="/why" className="transition-colors hover:text-ink">
            Warum WOLF AI
          </Link>
          <Link href="/today" className="transition-colors hover:text-ink">
            Demo
          </Link>
        </div>
      </div>

      <div className="grid gap-14 px-5 pb-10 pt-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 md:px-16 md:pt-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-dim px-3.5 py-[7px] text-[12.5px] font-semibold text-accent-strong">
            ● Next Best Action Engine
          </span>
          <h1 className="mt-5 text-[clamp(36px,5.4vw,58px)] font-extrabold leading-[1.05] text-balance">
            Dein Ziel. Dein Plan.
            <br />
            Deine <span className="text-accent">nächste beste
            <br />
            Entscheidung.</span>
          </h1>
          <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-ink-dim">
            WOLF AI analysiert Ernährung, Aktivität und Fortschritt und sagt dir jeden Tag, was
            wirklich zählt.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/onboarding">Meinen Plan erstellen</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/today">Demo starten</Link>
            </Button>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n}>
                <div className="font-mono text-[13px] font-semibold text-accent">{s.n}</div>
                <div className="mt-2.5 text-[16.5px] font-bold">{s.title}</div>
                <div className="mt-1.5 text-sm leading-relaxed text-ink-muted">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <PhoneMock />
      </div>

      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-10 text-[12.5px] text-ink-faint md:px-16">
        <span>© 2026 WOLF AI · Empfehlungen, keine medizinische Beratung.</span>
        <Link href="/pitch" className="transition-colors hover:text-ink-muted">
          Für Partner: Pitch ansehen →
        </Link>
      </div>
    </div>
  );
}
