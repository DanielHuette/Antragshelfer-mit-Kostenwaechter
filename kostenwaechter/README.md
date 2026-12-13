# Kostenwächter

[Deutsche Fassung](README.de.md) · [Running live in the Antragshelfer](https://daniel-huette.repocity.io/antragshelfer/#entwickler)

An answer memory for applications built on language models. It recognises a question that was already answered, even when it is worded differently or asked in another language. It then returns the stored answer instead of paying for a new one, and it logs what every request cost.

**Measured on 156 questions in six languages** (the [Antragshelfer](../README.md) test set plus reworded repeats and follow-up questions in a conversation), answering every question anew and with the memory, in the same run:

| | Without memory | With memory |
|---|---|---|
| Correct answers | 97.7 % | 97.7 % |
| Invented answers | 0 | 0 |
| Right source cited | 97.7 % | 96.1 % |
| Questions outside the sources recognised | 100.0 % | 100.0 % |
| Individual cases recognised | 100.0 % | 92.3 % |
| Cost per 1,000 questions | $10.82 | $6.86 |
| Median answer time | 8.4 s | 5.3 s |

- 70 of the 156 answers came from memory. An answer from memory cost **$0.00039**, a fresh answer **$0.01213**: **3.2 %** of the price.
- 8 questions that sound almost the same as a stored one but ask something else (another person, another direction, another condition) were all answered anew. None got a wrong stored answer.
- The one individual case that was missed with memory never reached the memory: Claude Haiku classified that question as general in this run. Individual cases are never stored or looked up.
- How much a deployment saves depends on how often its users repeat each other. The share in this test set was chosen for the measurement, so the live page shows the saving from real visitor questions next to it.

## How it works

```mermaid
flowchart LR
    A[Question] --> B[Claude Haiku writes a short German core question, without personal details]
    B --> C[Keyword search: the 3 most similar stored core questions]
    C -- none --> F[Answer anew and store it if fully backed]
    C -- candidates --> D{Claude Haiku: exactly the same meaning?}
    D -- no or unsure --> F
    D -- yes --> E{Same language?}
    E -- yes --> G[Stored answer with its quotes]
    E -- no --> H[Claude Sonnet translates, code checks every number]
    H -- numbers equal --> G
    H -- numbers differ --> F
```

| Part | What it does |
|---|---|
| `AnswerStore` | One SQLite file per application: stored answers, their translations and one cost line per request. `clear()` empties the answers and keeps the cost log. |
| `most_similar` | BM25 keyword search over the stored core questions. It needs no model and no noticeable memory on the server. |
| `Kostenwaechter.lookup` | Asks the model whether one of the candidates means exactly the same. Any doubt, an unreadable reply or a changed number in a translation counts as a miss. |
| `same_numbers` | Compares all numbers of the original and the translation, including Arabic-Indic digits and thousands separators. |
| `AnswerStore.savings` | Compares what the requests cost with what they would have cost if each had been answered anew, at the measured average of fresh answers. |

The application decides what may be stored. In the Antragshelfer that means only answers whose every sentence is backed by a quote, never an individual case, never a doubtful answer, and only the core question, never the visitor's own words. The memory is emptied every month, when the official sources are reloaded.

## Using it

```python
from pathlib import Path

from kostenwaechter import AnswerStore, Kostenwaechter, Reply


def ask(task: str, system: str, user: str) -> Reply:
    raise NotImplementedError("call a small, cheap model and return its text and cost")


store = AnswerStore(Path("antwortspeicher.sqlite3"))
guard = Kostenwaechter(store, ask)
found = guard.lookup(core_question, language)
if found.entry is None:
    ...  # answer anew, then guard.remember(core_question, language, answer, data)
guard.record("memory" if found.entry else "model", cost)
```

## Measuring it again

The measurement runs on the server inside the Antragshelfer: `uv run antragshelfer kostenmessung` answers the test set without and with memory, judges both with Claude Sonnet against the official answers and writes `results/kostenwaechter.json`. The same limits guard every deployment: no more invented answers than without memory, and at most 2 points fewer correct answers, right sources and recognised refusals.

## Development

```bash
uv sync
uv run pytest
uv run ruff check .
uv run mypy
```

MIT licence.
