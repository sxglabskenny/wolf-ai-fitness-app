import Link from "next/link";
import { Wordmark } from "@/components/nav/Wordmark";
import { Button } from "@/components/ui/Button";

export default function WhyPage() {
  return (
    <div className="mx-auto max-w-[900px] px-5 pb-20 md:px-16">
      <div className="flex items-center justify-between py-5">
        <Wordmark />
        <Link href="/" className="text-sm text-ink-muted transition-colors hover:text-ink">
          Zurück
        </Link>
      </div>

      <div className="pt-5 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent-line bg-accent-dim px-3.5 py-[7px] text-[12.5px] font-semibold text-accent-strong">
          Produktabgrenzung
        </span>
        <h1 className="mt-[18px] text-[clamp(28px,4.5vw,42px)] font-extrabold">Warum WOLF AI?</h1>
      </div>

      <div className="mt-9 grid overflow-hidden rounded-lg border border-border md:grid-cols-2">
        <div className="border-b border-border p-8 md:border-b-0 md:border-r">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink-muted">
            Klassischer Tracker
          </h3>
          <p className="mt-[18px] text-[20px] font-bold leading-snug">
            „Was hast du gegessen? Wie viel wiegst du? Wie viele Schritte bist du gegangen?“
          </p>
          <ul className="mt-[22px] flex flex-col gap-3.5">
            {[
              "Erfasst Daten, überlässt dir die Auswertung",
              "Zeigt Zahlen ohne Kontext oder Priorität",
              "Du musst jeden Tag selbst entscheiden",
            ].map((item) => (
              <li key={item} className="pl-[18px] text-sm text-ink-muted before:float-left before:-ml-[18px] before:content-['·']">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[radial-gradient(120%_100%_at_0%_0%,rgba(231,163,62,0.14),#111316_60%)] p-8">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent-strong">WOLF AI</h3>
          <p className="mt-[18px] text-[20px] font-bold leading-snug">„Was solltest du jetzt tun?“</p>
          <ul className="mt-[22px] flex flex-col gap-3.5">
            {[
              "Verbindet alle Daten zu einer Entscheidung",
              "Erklärt jede Empfehlung transparent",
              "Passt deinen Plan automatisch an deinen Fortschritt an",
            ].map((item) => (
              <li key={item} className="pl-[18px] text-sm text-ink-dim before:float-left before:-ml-[18px] before:text-accent before:content-['→']">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-[34px] text-center text-[15.5px] text-ink-dim">
        Tracking sammelt Daten. <strong className="text-ink">Coaching macht daraus Entscheidungen.</strong>
      </p>

      <div className="mt-[30px] text-center">
        <Button asChild>
          <Link href="/today">Demo ansehen</Link>
        </Button>
      </div>
    </div>
  );
}
