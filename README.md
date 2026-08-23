# WOLF AI

Dein Ziel. Dein Plan. Deine nächste beste Entscheidung.

WOLF AI ist eine Produktdemo für einen intelligenten Ernährungs- und Abnehmcoach mit einer
**Next Best Action Engine** im Zentrum: die App zeigt nicht nur Daten, sondern trifft und erklärt
täglich eine konkrete Entscheidung für den Nutzer.

> **Wichtiger Hinweis zu diesem Repo:** Der Code wurde in einer Sandbox ohne Zugriff auf die
> npm-Registry geschrieben — `npm install` / `next build` konnten dort **nicht** ausgeführt werden.
> Jede Datei wurde manuell auf Syntaxfehler und auf korrekte Imports/Exports geprüft, aber ein
> echter Next.js-Build-Lauf steht noch aus. Führe nach dem Klonen `npm install && npm run dev` aus
> und behebe eventuelle kleinere Typfehler, bevor du produktiv damit arbeitest.
>
> Eine vollständig getestete, interaktive Version des kompletten Produkts (identische Screens,
> identische Demo-Logik, ohne Installation) läuft bereits live als Artefakt — nutze sie als
> Referenz für Verhalten und Design, falls beim lokalen Build etwas abweicht.

## 1. Architektur

```
app/
  page.tsx                 Landing Page
  onboarding/page.tsx       13→8-stufiger Onboarding-Wizard + Analyse-Animation + Plan-Ergebnis
  why/page.tsx               "Warum WOLF AI?" Vergleichsscreen (Tracker vs. Coach)
  pitch/page.tsx              Versteckte Investor/Partner-Pitch-Route
  (app)/layout.tsx           App-Shell: Topbar + Bottom Navigation (Heute/Plan/Coach/Fortschritt/Profil)
  (app)/today/page.tsx        Home Dashboard: Today Score, Kalorien/Protein/Schritte, Next Best Action, Hunger Radar
  (app)/coach/page.tsx        AI Coach Chat inkl. Quick Actions, strukturierte Antwort-Cards, Food Scanner
  (app)/plan/page.tsx         Tages-Timeline, AI Meal Planner, Rezept-Engine mit Filtern, AI Rezept-Generator
  (app)/progress/page.tsx     Gewichtschart (Recharts), Weekly Review mit Decision Transparency, Share Card
  (app)/profile/page.tsx      Profil, Datenschutz-Platzhalter (Export/Löschen), Links zu Why/Pitch

components/
  ui/            Button, Card, ProgressBar, ScoreRing, CountUp, Sheet (Radix Dialog)
  nav/            Wordmark, BottomNav
  dashboard/      NextBestActionCard, HungerRadarCard, MealPlannerSheet
  coach/          CoachCardView (rendert die 4 strukturierten AI-Antworttypen), FoodScannerSheet
  progress/       WeightChart (Recharts), ShareCard (9:16 Story-Export-Vorschau)
  marketing/      PhoneMock (Hero-Vorschau)

lib/
  types/          Alle Domain-Modelle (User, Goals, WeightEntry, Meal, FoodEntry, Training, Steps,
                  Sleep, HungerScoreEntry, CoachConversation, AIRecommendation, WeeklyReview, ...)
                  — 1:1 vorbereitet für eine spätere Supabase/Postgres-Anbindung.
  data/           demo-data.ts — deterministisches 21-Tage-Demo-Konto "Kenny", in sich konsistent
                  über alle Screens hinweg (dieselben Zahlen wie im Produkt-Spec).
  ai/
    decision-engine.ts   Regelbasierte Adaptive Coaching Engine (siehe unten) — kein LLM, deterministisch, testbar.
    nutrition.ts          Energiebedarf (Mifflin-St Jeor), Proteinziel, Tagesrest-Berechnung, Today-Score-Formel.
    coach.ts               AI-Service-Layer: demo-Antworten ODER echter LLM-Call, siehe "AI-Architektur" unten.
    prompts.ts              System-Prompts für den Fall, dass ein echter Provider konfiguriert ist.
  utils/cn.ts       Tailwind-Class-Merge-Helper (clsx + tailwind-merge)

store/
  useAppStore.ts     Zustand-Store: einzige Quelle der Wahrheit für den "heutigen" Zustand
                     (Kalorien/Protein werden aus fixen Mahlzeiten + einem flexiblen Dinner-Slot
                     abgeleitet, nie kumulativ addiert — verhindert Doppelzählung bei mehrfachen
                     Coach-/Planner-Interaktionen am selben Tag).
```

**State-Management:** Zustand (siehe `store/useAppStore.ts`). Kein Redux, keine Context-Kaskaden.

**Daten:** Aktuell ausschließlich `lib/data/demo-data.ts` (In-Memory, kein Netzwerk, kein Login).
Die Typen in `lib/types` sind so geschnitten, dass ein späteres Supabase-Schema (`users`, `goals`,
`weight_entries`, `food_entries`, `training`, `steps`, `sleep`, `hunger_scores`,
`coach_conversations`, `ai_recommendations`, `weekly_reviews`) direkt darauf abbildet.

## 2. Implementierte Features

- **Next Best Action Engine** — `lib/ai/decision-engine.ts` + `lib/ai/nutrition.ts` treffen und
  begründen jede Empfehlung (Protein-Lücke, Pizza-Umplanung, Gewichts-Stagnation, Weekly Review).
- **Adaptive Coaching Engine** — regelbasiert, exakt nach Produkt-Spec:
  - Gewichtsverlust > 1 % Körpergewicht/Woche → Defizit reduzieren
  - 0,4–0,8 % / Woche → Plan halten
  - 14 Tage kein Fortschritt + Adhärenz > 85 % → Aktivität erhöhen / Kalorien moderat senken
  - Adhärenz < 70 % → NICHT Kalorien senken, erst Compliance verbessern
  - Jede Entscheidung liefert einsehbare `reasons[]` (Decision Transparency, "Warum?"-Panel).
- **AI Coach** — Chat mit Quick Actions, strukturierte Antwort-Cards (Mahlzeiten-Optionen,
  Tag-Umplanung, Entscheidungs-Begründung, Scan-Ergebnis), Pizza-Flow plant den Tag automatisch um.
- **Food Scanner (Demo)** — Beispielbild → simulierte Analyse → Vorher/Nachher-Optimierung.
- **AI Meal Planner & Rezept-Generator** — Textinput → passende Optionen; Rezept-Engine mit
  Tag-Filtern (High Protein, Low Cal, Schnell, Meal Prep, Frühstück/Mittag/Abend/Snack).
- **Onboarding** — Ziel → Biometrie → Gewicht/Zielgewicht → Aktivität → Ambition, mit
  Analyse-Animation und einem aus echten Formeln (nicht hardcoded) berechneten Plan-Ergebnis.
- **Progress / Weekly Review** — Recharts-Gewichtschart (Rohwerte + geglätteter Trend),
  Adhärenz-Kennzahlen, Weekly-Review-Karte mit Decision Transparency, 9:16 Story-Share-Card.
- **Warum-WOLF-AI-Screen** & **versteckte /pitch-Route** (Problem/Opportunity/Solution/Roadmap).
- **Läuft ohne API-Key** — `lib/ai/coach.ts` liefert deterministische, aber kontextsensitive
  Antworten, solange `OPENAI_API_KEY`/`ANTHROPIC_API_KEY` nicht gesetzt ist. Wird ein Key gesetzt,
  ruft dieselbe Funktion stattdessen den LLM-Provider auf — bei jedem Fehler fällt sie automatisch
  auf die Demo-Antwort zurück, die App kann dadurch nie "kaputtgehen".

**Bewusst als Demo-Simulation statt Vollausbau umgesetzt** (Produkt-Spec erlaubt das explizit für
Dinge, die den Rahmen einer Demo sprengen würden): echte Bildanalyse (Food Scanner nutzt ein
festes Beispielergebnis), echte Kamera-/Foto-Uploads, echte Supabase-Persistenz, echte Push-
Notifications, echte Wearable-Anbindungen (alle als Roadmap-Punkte auf `/pitch` sichtbar).

## 3. Demo-Flow (60 Sekunden)

1. `/` — Landing, Claim, Hero-Mockup.
2. `/today` ("Demo starten") — Today Score 84, NBA-Card: "Dir fehlen noch 53 g Protein."
3. Klick "Mahlzeit planen" → 3 Optionen → "Übernehmen" → Dashboard aktualisiert sich sofort.
4. `/coach` → Quick Action "Ich gehe Pizza essen." → AI reserviert 900 kcal → "Tag automatisch
   umplanen" → zurück zu `/today`: Kalorien, NBA-Text und Plan-Timeline sind konsistent umgeplant.
5. `/progress` → Weekly Review: "Dein Fortschritt liegt exakt im Zielbereich… Plan unverändert
   lassen", mit aufklappbarer Begründung.
6. `/pitch` (Link im Landing-Footer bzw. im Profil) — Investor-Pitch mit Formel
   Plan + Verhalten + Fortschritt + AI = Next Best Action.

## 4. Startbefehl

```bash
npm install
cp .env.example .env.local   # optional — App läuft auch ohne
npm run dev                  # http://localhost:3000
```

Produktion:

```bash
npm run build
npm run start
```

## 5. Environment Variables

Alle optional — ohne sie läuft die komplette App im Demo-Modus:

| Variable | Zweck |
|---|---|
| `OPENAI_API_KEY` | Wenn gesetzt, nutzt `lib/ai/coach.ts` einen echten LLM-Call statt Demo-Antworten. |
| `ANTHROPIC_API_KEY` | Alternativer Provider-Schlüssel (Anbindung in `lib/ai/coach.ts` austauschbar). |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Reserviert für eine spätere echte Persistenz-Anbindung — aktuell ungenutzt, die App läuft komplett auf `lib/data/demo-data.ts`. |

Siehe `.env.example`.
