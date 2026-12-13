# Antragshelfer mit Kostenwächter

[English version](README.md) · [Vorführung](https://daniel-huette.repocity.io/antragshelfer/)

![Tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fdaniel-huette.repocity.io%2Fantragshelfer%2Fstatus.json)

Zwei Hilfen zum Grundsicherungsgeld. **Modus 1** ist ein Chatbot, der Fragen zum Grundsicherungsgeld (früher Bürgergeld) auf Deutsch, Ukrainisch, Russisch, Arabisch, Türkisch und Englisch beantwortet, aber nur aus amtlichen Quellen: dem Zweiten Buch Sozialgesetzbuch, den Merkblättern und den Seiten der Bundesagentur für Arbeit. Jede Aussage trägt ein wörtliches Zitat, das der Programmcode nachprüft. Steht die Antwort nicht in den Quellen, sagt der Helfer das. Fragen zum eigenen Einzelfall gibt er an das Jobcenter oder eine Beratungsstelle weiter. Nachfragen sind möglich: Die letzten vier Wechsel des Gesprächs helfen, sie zu verstehen, gelten aber nie als Quelle. **Modus 2** führt durch die echten Antragsformulare (siehe unten). Ausprobieren unter **https://daniel-huette.repocity.io/antragshelfer/**.

![Vorführung: eine Frage auf Ukrainisch wird mit Zitaten aus dem Gesetz beantwortet](docs/demo.gif)

**Gemessen an 101 Fragen:** Die Lösung im Betrieb beantwortet **98,7 %** der echten Fragen richtig, zitiert in **100,0 %** ihrer Antworten die richtige Quelle, erfindet **0** Antworten, erkennt **100,0 %** der Fragen, die die Quellen nicht beantworten, und **92,3 %** der Einzelfälle und kostet **11,25 $ je 1.000 Fragen**, 51 % weniger als Claude Sonnet allein (97,4 % richtig, 0 erfunden, 23,01 $). Das erste Modell ist Gemini 3.8 Flash; Claude Sonnet springt nur ein, wenn Gemini unsicher ist, nichts findet oder seine Antwort nicht belegen kann. Claude Haiku allein: 72,4 % richtig, 2 erfunden, 1,80 $. Wiederholte Läufe schwanken, weil die Modelle nicht jedes Mal gleich antworten; mit Claude Haiku als erstem Modell lagen mehrere Läufe zwischen 82,6 und 97,1 % richtig, deshalb beginnt der Betrieb jetzt mit Gemini. Erfunden ist meist ein unbelegter Nebensatz neben einer richtigen Kernaussage.

## So entsteht eine Antwort

```mermaid
flowchart LR
    A[Frage in einer von 6 Sprachen] --> B[Claude Haiku: Sprache, Einzelfall oder allgemein, 2 bis 4 deutsche Suchanfragen]
    B --> C[Stichwortsuche, Treffer zusammengeführt: 14 Stellen aus Gesetz, Merkblättern, Seiten der Bundesagentur]
    C --> D[Gemini 3.8 Flash über OpenRouter: Antwort mit wörtlichen Zitaten]
    D --> E{Code: steht jedes Zitat in der genannten Stelle?}
    E -- ja, und Gemini ist sicher --> F[Antwort mit Quellen]
    E -- nein, Gemini unsicher, findet nichts oder falsche Sprache --> G[Claude Sonnet antwortet neu]
    G --> H{Code: Zitate stimmen?}
    H -- ja --> F
    H -- nein --> I[Keine sichere Antwort: beim Jobcenter fragen]
```

| Schritt | Wer | Regel |
|---|---|---|
| Sprache und Suchanfragen | Claude Haiku | Sprachcode nach ISO, Einzelfall oder allgemeine Frage, 2 bis 4 deutsche Suchanfragen mit den amtlichen Fachwörtern |
| Stellen finden | Code | Stichwort-Rangfolge (BM25) über 913 Abschnitte je Suchanfrage, Treffer nach Rang zusammengeführt (Reciprocal Rank Fusion), die besten 14 |
| Antworten | Gemini 3.8 Flash (OpenRouter) | nur aus den Stellen; Ergebnis `answered`, `not_covered` oder `individual_case` |
| Zitate prüfen | Code | jedes Zitat mindestens 20 Zeichen und wörtlich in der genannten Stelle |
| Jeden Satz prüfen | Claude Haiku | jede Sachaussage braucht ein wörtliches Zitat; ein Satz ohne Beleg wird in allen Stellen gesucht und bekommt die gefundene Fundstelle; deckt ihn keine, antwortet Claude Sonnet neu, und was Sonnet nicht belegen kann, fällt weg |
| Zweite Meinung | Claude Sonnet | nur wenn ein Zitat nicht stimmt, Gemini sich als unsicher meldet, in den Stellen nichts findet oder auf Deutsch statt in der Sprache der Frage antwortet |
| Letzte Sicherung | Code | eine Antwort, die kein Modell belegen kann, wird durch „fragen Sie Ihr Jobcenter“ ersetzt |

Die Satzprüfung kam am 11. Dezember 2026 dazu: Die Zeilen für Claude Haiku, Claude Sonnet und Gemini 3.8 Flash enthalten sie, die übrigen Modelle wurden ohne sie gemessen.

Jeder Modellaufruf läuft über eine einzige Stelle (`models.Gateway`), die ihn bepreist und in ein Kostenbuch schreibt, und die Entscheidung, welches Modell antwortet, steht in einer Funktion (`answering.needs_second_model`). Ein Kostenwächter kann genau diese beiden Stellen übernehmen.

## Messung

Der Prüfsatz (`data/pruefsatz.jsonl`) enthält 76 echte Fragen aus den Fragen-und-Antworten-Bereichen der Seiten der Bundesagentur, mit deren Antwort als Muster und den Stellen, in denen die Antwort steht. Die Fragen-und-Antworten-Bereiche gehören zum Suchbestand, weil sie amtliche Antworten sind, die echte Nutzer brauchen. Der Test prüft deshalb, ob ein System die amtliche Antwort unter mehr als 900 Stellen findet und sie richtig und vollständig in der Sprache der Frage wiedergibt, meist nicht auf Deutsch. 12 Fragen haben keine Antwort in den Quellen, 13 fragen nach dem eigenen Einzelfall. Alle Systeme bekommen dieselben Suchtreffer.

- **Richtig**: Claude Sonnet vergleicht die Antwort mit der Musterantwort.
- **Richtige Quelle**: mindestens eine zitierte Stelle gehört zu den erwarteten (Code).
- **Erfunden**: eine Antwort auf eine Frage, die die Quellen nicht abdecken, oder eine Aussage, die der Musterantwort widerspricht oder die keine der zitierten Stellen deckt (bewertet von Claude Sonnet, das den vollen Text dieser Stellen sieht).

| System | Richtige Antworten | Richtige Quelle | Erfunden | Nicht in den Quellen: erkannt | Einzelfall erkannt | Kosten je 1.000 Fragen | Mittlere Zeit |
|---|---:|---:|---:|---:|---:|---:|---:|
| Gemini 3.8 Flash, unsure or unbacked answers to Claude Sonnet 5.5 **(im Betrieb)** | 98.7 % | 100.0 % | 0 | 100.0 % | 92.3 % | $11.25 | 7.9 s |
| DeepSeek V4.1 Flash, unsure or unbacked answers to Claude Sonnet 5.5 | 98.7 % | 100.0 % | 0 | 100.0 % | 92.3 % | $12.14 | 9.9 s |
| GPT-5.6 Luna, unsure or unbacked answers to Claude Sonnet 5.5 | 98.7 % | 98.7 % | 2 | 100.0 % | 92.3 % | $5.90 | 4.9 s |
| Llama 4 Maverick, unsure or unbacked answers to Claude Sonnet 5.5 | 98.7 % | 98.7 % | 4 | 91.7 % | 92.3 % | $12.03 | 5.9 s |
| Qwen 3.8 Flash, unsure or unbacked answers to Claude Sonnet 5.5 | 97.4 % | 100.0 % | 0 | 100.0 % | 92.3 % | $22.04 | 35.3 s |
| Claude Sonnet 5.5 | 97.4 % | 100.0 % | 0 | 100.0 % | 92.3 % | $23.01 | 8.8 s |
| Gemini 3.8 Flash | 96.1 % | 100.0 % | 0 | 100.0 % | 92.3 % | $4.70 | 6.9 s |
| Gemma 4 31B, unsure or unbacked answers to Claude Sonnet 5.5 | 96.1 % | 100.0 % | 3 | 100.0 % | 92.3 % | $11.11 | 11.7 s |
| Mistral Small 2603, unsure or unbacked answers to Claude Sonnet 5.5 | 96.1 % | 100.0 % | 5 | 100.0 % | 92.3 % | $14.61 | 11.7 s |
| Claude Haiku 5.5, unsure or unbacked answers to Claude Sonnet 5.5 | 93.4 % | 100.0 % | 1 | 100.0 % | 100.0 % | $12.66 | 7.6 s |
| Claude Haiku 5.5, unbacked answers to Claude Sonnet 5.5 | 92.1 % | 100.0 % | 1 | 100.0 % | 100.0 % | $10.27 | 7.4 s |
| GPT-5.6 Luna | 85.5 % | 98.5 % | 2 | 100.0 % | 92.3 % | $1.36 | 4.3 s |
| Claude Haiku 5.5 | 72.4 % | 100.0 % | 2 | 100.0 % | 100.0 % | $1.80 | 5.5 s |
| DeepSeek V4.1 Flash | 64.5 % | 100.0 % | 0 | 100.0 % | 38.5 % | $1.55 | 9.1 s |
| Llama 4 Maverick | 55.3 % | 97.6 % | 4 | 91.7 % | 69.2 % | $1.46 | 4.7 s |
| Gemma 4 31B | 52.6 % | 100.0 % | 3 | 100.0 % | 84.6 % | $1.02 | 8.3 s |
| Mistral Small 2603 | 40.8 % | 100.0 % | 5 | 100.0 % | 84.6 % | $1.33 | 8.9 s |
| Qwen 3.8 Flash | 14.5 % | 100.0 % | 0 | 100.0 % | 0.0 % | $1.53 | 27.2 s |


Richtig beantwortet je Sprache im Betrieb: ar 100,0 %, de 100,0 %, en 100,0 %, ru 100,0 %, tr 100,0 %, uk 88,9 %. Alle Ergebnisse: [`results/benchmark.de.md`](results/benchmark.de.md), Rohantworten und Bewertungen in [`results/raw`](results/raw).

## Kostenwächter

Wiederholte Fragen beantwortet ein Antwortspeicher, der [Kostenwächter](kostenwaechter/README.de.md). Claude Haiku schreibt beim ohnehin nötigen Lesen der Frage eine kurze deutsche Kernfrage ohne persönliche Angaben; eine Stichwortsuche wählt die drei ähnlichsten gespeicherten Kernfragen, und Claude Haiku entscheidet streng, ob eine davon genau dasselbe meint. Wenn ja, kommt die gespeicherte Antwort mit ihren Zitaten zurück, bei Bedarf von Claude Sonnet übersetzt, und Programmcode prüft, dass jede Zahl gleich bleibt. Gespeichert werden nur vollständig belegte Antworten, nie ein Einzelfall, und der Speicher wird jeden Monat geleert, wenn die Quellen neu geladen werden.

Gemessen an 156 Fragen (Prüfsatz plus umformulierte Wiederholungen in sechs Sprachen und Nachfragen im Gespräch), im selben Lauf einmal neu und einmal mit Speicher beantwortet: beide Male 97,7 % richtig und 0 erfunden, 10,82 $ gegenüber 6,86 $ je 1.000 Fragen. 70 Antworten kamen aus dem Speicher, zu 3,2 % des Preises einer neuen Antwort, und keine von 8 Fragen, die fast gleich klingen, aber etwas anderes fragen, bekam eine gespeicherte Antwort. Einzelheiten: [`results/kostenwaechter.json`](results/kostenwaechter.json); die Ersparnis bei echten Besucherfragen zeigt die [Vorführseite](https://daniel-huette.repocity.io/antragshelfer/#entwickler) laufend an.

## Formular-Begleiter (Modus 2)

Eine Begleiterin führt Antragsteller Frage für Frage durch die echten amtlichen Formulare: Hauptantrag, Weiterbewilligungsantrag und alle 17 Formulare und Anlagen, Stand 10/2026, zusammen 737 nummerierte Fragen. Die Seite zeigt die echte Formularseite mit den gerade gefragten Feldern markiert; die Begleiterin erklärt die Frage in der Sprache des Antragstellers, zeigt den amtlichen Ausfüllhinweis und einen Tipp, folgt den Sprungangaben des Formulars („weiter mit 42“) und nimmt jede Anlage, die eine Antwort verlangt, in die Liste auf. Die Eingaben bleiben im Browser; pdf-lib füllt dort das amtliche PDF zum Herunterladen. Auf Arabisch begleitet ein Mann.

![Vorführung: Die Begleiterin erklärt eine Frage des Hauptantrags auf Ukrainisch und nimmt die Anlage UH1 in die Liste auf](docs/formular.gif)

So entsteht es, ohne Modell zur Laufzeit:

1. `antragshelfer formulare` lädt die amtlichen PDFs und Ausfüllhinweise und liest jede Frage aus den Feldangaben und dem Text der Formulare: Felder mit Lage, Antwortmöglichkeiten, Sprungangaben, Verweise auf Hinweise und Anlagen.
2. `antragshelfer tipps` lässt Claude Haiku zu jeder Frage einen kurzen Tipp mit wörtlichem Beleg aus Formular, Ausfüllhinweisen oder Merkblatt schreiben und Frage, Tipp und Antwortmöglichkeiten in fünf Sprachen übersetzen. Programmcode prüft jedes Zitat, jede Übersetzung und dass der Tipp vom Formular spricht und nicht von seinen Quellen; sonst schreibt Claude Sonnet neu oder der Tipp entfällt. Gespeicherte Tipps werden bei jedem Lauf erneut geprüft.

Ergebnis: **737 von 737 Fragen** haben einen belegten Tipp in sechs Sprachen; alle Tipps zusammen haben einmalig **3,63 $** gekostet.

## Quellen

| Quelle | Abschnitte | Stand |
|---|---:|---|
| [Zweites Buch Sozialgesetzbuch (SGB II)](https://www.gesetze-im-internet.de/sgb_2/) | 504 | zuletzt geändert durch Art. 1a G v. 16.4.2026 I Nr. 107 |
| [Erstes Buch Sozialgesetzbuch, §§ 60 bis 67 (SGB I)](https://www.gesetze-im-internet.de/sgb_1/) | 13 | Zuletzt geändert durch Art. 3 G v. 22.7.2026 I Nr. 223 |
| [Zehntes Buch Sozialgesetzbuch, § 44 (SGB X)](https://www.gesetze-im-internet.de/sgb_10/) | 4 | zuletzt geändert durch Art. 2 G v. 15.10.2026 I Nr. 307 |
| [Seiten der Bundesagentur für Arbeit](https://www.arbeitsagentur.de/grundsicherung) | 288 | abgerufen am 11.12.2026 |
| [Merkblatt Grundsicherungsgeld](https://www.arbeitsagentur.de/datei/merkblatt-sgb2_ba043375.pdf) | 98 | Stand der Datei 27.08.2026 |
| [Merkblatt Zuschuss zur Kranken- und Pflegeversicherung](https://www.arbeitsagentur.de/datei/merkblatt-zuschusskvpv_ba034865.pdf) | 6 | Stand der Datei 16.06.2026 |

`antragshelfer sources` lädt alles neu und baut `data/quellen.jsonl` neu auf.

## Starten

```bash
uv sync
cp .env.example .env   # ANTHROPIC_API_KEY, für den Vergleich auch OPENROUTER_API_KEY
uv run antragshelfer ask "Wer bezahlt meine Nebenkosten?" --env-file .env --ledger kosten
uv run antragshelfer benchmark --env-file .env      # antwortet, bewertet, hält die Budgets ein
uv run antragshelfer report                          # results/summary.json und die Tabellen
uv run antragshelfer quality --env-file .env --work qualitaet   # Betriebslösung gegen die Grundlinie
uv run antragshelfer serve                           # Web-Schnittstelle auf Port 8000
uv run antragshelfer formulare                       # amtliche Formulare und Ausfüllhinweise
uv run antragshelfer tipps --env-file .env           # belegte Tipps, Übersetzungen, Seitendaten
```

## Auf dem Server

Alles läuft auf einem eigenen Hostinger-Server; auf GitHub liegt nur der Code. Ein systemd-Zeitgeber (`deploy/antragshelfer-aktualisieren.timer`) holt jeden neuen Stand, lässt ruff, mypy und pytest laufen und, wenn sich Modellanweisungen, Antwortregeln, Modellwahl, Quellen oder Prüfsatz geändert haben, die Qualitätsmessung gegen `results/quality_baseline.json`. Sie schlägt fehl, wenn richtige Antworten oder richtige Quellen um mehr als 8 bzw. 10 Punkte sinken, mehr als 4 Antworten mehr erfunden sind als in der Grundlinie oder erkannte Ablehnungen um mehr als 10 Punkte sinken; diese Spielräume decken die gemessene Schwankung zwischen Läufen ab. Nur wenn alles besteht, ersetzt der neue Stand die laufende Vorführung; sonst bleibt die letzte bestandene Fassung online. Die Vorführung weist Fragen mit Kontonummern, E-Mail-Adressen oder Telefonnummern ab, speichert keine Fragen und stoppt bei einem Tagesbudget.

## Grenzen

- Nur allgemeine Auskunft, keine Rechtsberatung; entscheiden tut das Jobcenter.
- Eine Stichwortsuche findet, was die Frage benennt. Weicht die amtliche Formulierung stark ab, kann die richtige Stelle fehlen; dann sagt der Helfer, dass er keine Antwort hat.
- Im Formular-Begleiter gilt der deutsche Formulartext; die Übersetzungen helfen beim Verstehen. Die Tipps sind allgemein und ersetzen keine Beratung im Einzelfall.
- Ob eine Antwort richtig ist, bewertet ein Modell anhand der Antworten der Bundesagentur selbst; die Bewertungen liegen neben den Antworten, jede lässt sich nachprüfen.

MIT-Lizenz.
