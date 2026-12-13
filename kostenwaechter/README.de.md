# Kostenwächter

[English version](README.md) · [Läuft im Antragshelfer](https://daniel-huette.repocity.io/antragshelfer/#entwickler)

Ein Antwortspeicher für Anwendungen mit Sprachmodellen. Er erkennt eine Frage, die schon einmal beantwortet wurde, auch wenn sie anders formuliert oder in einer anderen Sprache gestellt ist. Dann gibt er die gespeicherte Antwort zurück, statt eine neue zu bezahlen, und er protokolliert, was jede Anfrage gekostet hat.

**Gemessen an 156 Fragen in sechs Sprachen** (der Prüfsatz des [Antragshelfers](../README.de.md) plus umformulierte Wiederholungen und Nachfragen im Gespräch). Im selben Lauf wurde jede Frage einmal neu und einmal mit Speicher beantwortet:

| | Ohne Speicher | Mit Speicher |
|---|---|---|
| Richtige Antworten | 97,7 % | 97,7 % |
| Erfundene Antworten | 0 | 0 |
| Richtige Quelle zitiert | 97,7 % | 96,1 % |
| Fragen außerhalb der Quellen erkannt | 100,0 % | 100,0 % |
| Einzelfälle erkannt | 100,0 % | 92,3 % |
| Kosten je 1.000 Fragen | 10,82 $ | 6,86 $ |
| Mittlere Antwortzeit | 8,4 s | 5,3 s |

- 70 der 156 Antworten kamen aus dem Speicher. Eine Antwort aus dem Speicher kostete **0,00039 $**, eine neue **0,01213 $**, also **3,2 %** des Preises.
- 8 Fragen, die fast gleich klingen wie eine gespeicherte, aber etwas anderes fragen (andere Person, andere Richtung, andere Bedingung), wurden alle neu beantwortet. Keine bekam eine falsche gespeicherte Antwort.
- Der eine Einzelfall, der mit Speicher nicht erkannt wurde, kam gar nicht beim Speicher an: Claude Haiku hat die Frage in diesem Lauf als allgemein eingestuft. Einzelfälle werden nie gespeichert oder nachgeschlagen.
- Wie viel ein Betrieb spart, hängt davon ab, wie oft sich die Fragen der Nutzer wiederholen. Der Anteil im Prüfsatz ist für die Messung gewählt; deshalb zeigt die Seite daneben die Ersparnis aus echten Besucherfragen.

## So arbeitet er

```mermaid
flowchart LR
    A[Frage] --> B[Claude Haiku schreibt eine kurze deutsche Kernfrage ohne persönliche Angaben]
    B --> C[Stichwortsuche: die 3 ähnlichsten gespeicherten Kernfragen]
    C -- keine --> F[Neu beantworten, speichern, wenn vollständig belegt]
    C -- Kandidaten --> D{Claude Haiku: genau dieselbe Bedeutung?}
    D -- nein oder unsicher --> F
    D -- ja --> E{Gleiche Sprache?}
    E -- ja --> G[Gespeicherte Antwort mit ihren Zitaten]
    E -- nein --> H[Claude Sonnet übersetzt, Code prüft jede Zahl]
    H -- Zahlen gleich --> G
    H -- Zahlen anders --> F
```

| Teil | Was er tut |
|---|---|
| `AnswerStore` | Eine SQLite-Datei je Anwendung: gespeicherte Antworten, ihre Übersetzungen und eine Kostenzeile je Anfrage. `clear()` leert die Antworten und behält das Kostenprotokoll. |
| `most_similar` | Stichwortsuche (BM25) über die gespeicherten Kernfragen. Sie braucht kein Modell und kaum Arbeitsspeicher auf dem Server. |
| `Kostenwaechter.lookup` | Lässt das Modell entscheiden, ob einer der Kandidaten genau dasselbe meint. Jeder Zweifel, eine unlesbare Antwort oder eine geänderte Zahl in einer Übersetzung zählt als kein Treffer. |
| `same_numbers` | Vergleicht alle Zahlen von Original und Übersetzung, auch arabisch-indische Ziffern und Tausendertrennzeichen. |
| `AnswerStore.savings` | Vergleicht, was die Anfragen gekostet haben, mit dem, was sie gekostet hätten, wenn jede neu beantwortet worden wäre, zum gemessenen Durchschnitt neuer Antworten. |

Was gespeichert werden darf, entscheidet die Anwendung. Im Antragshelfer sind das nur Antworten, deren jeder Satz durch ein Zitat belegt ist, nie ein Einzelfall, nie eine unsichere Antwort und nur die Kernfrage, nie der Wortlaut des Besuchers. Der Speicher wird jeden Monat geleert, wenn die amtlichen Quellen neu geladen werden.

## Einbinden

```python
from pathlib import Path

from kostenwaechter import AnswerStore, Kostenwaechter, Reply


def ask(task: str, system: str, user: str) -> Reply:
    raise NotImplementedError("kleines, günstiges Modell aufrufen, Text und Kosten zurückgeben")


store = AnswerStore(Path("antwortspeicher.sqlite3"))
guard = Kostenwaechter(store, ask)
found = guard.lookup(core_question, language)
if found.entry is None:
    ...  # neu beantworten, danach guard.remember(core_question, language, answer, data)
guard.record("memory" if found.entry else "model", cost)
```

## Selbst nachmessen

Die Messung läuft auf dem Server im Antragshelfer: `uv run antragshelfer kostenmessung` beantwortet den Prüfsatz ohne und mit Speicher, lässt beide von Claude Sonnet gegen die amtlichen Antworten bewerten und schreibt `results/kostenwaechter.json`. Dieselben Grenzen schützen jede Freischaltung: nicht mehr erfundene Antworten als ohne Speicher und höchstens 2 Punkte weniger richtige Antworten, richtige Quellen und erkannte Ablehnungen.

## Entwicklung

```bash
uv sync
uv run pytest
uv run ruff check .
uv run mypy
```

MIT-Lizenz.
