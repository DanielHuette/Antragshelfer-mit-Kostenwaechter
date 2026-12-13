# Antragshelfer mit Kostenwächter

[Deutsche Fassung](README.de.md) · [Live demo](https://daniel-huette.repocity.io/antragshelfer/)

![tests](https://img.shields.io/endpoint?url=https%3A%2F%2Fdaniel-huette.repocity.io%2Fantragshelfer%2Fstatus.json)

Two ways of help with the German Grundsicherungsgeld. **Mode 1** is a chatbot that answers questions about the German Grundsicherungsgeld (formerly Bürgergeld) in German, Ukrainian, Russian, Arabic, Turkish and English, but only from official sources: the Second Book of the Social Code, the leaflets and the pages of the Federal Employment Agency. Every statement carries a word-for-word quote that the code checks. When the sources do not answer a question, it says so. Questions about a person's own case go to the Jobcenter or an advice centre. Follow-up questions work: the last four turns of the conversation help to understand them, but never count as a source. **Mode 2** guides applicants through the real application forms (see below). Try it at **https://daniel-huette.repocity.io/antragshelfer/**.

![Demo: a question in Ukrainian is answered with quotes from the law](docs/demo.gif)

**Measured on 101 questions:** the system in production answers **98.7 %** of the real questions correctly, cites the right source in **100.0 %** of its answers, invents **0** answers, recognises **100.0 %** of the questions the sources cannot answer and **92.3 %** of the individual cases, and costs **$11.25 per 1,000 questions**, 51 % less than Claude Sonnet alone (97.4 % correct, 0 invented, $23.01). The first model is Gemini 3.8 Flash; Claude Sonnet only steps in when Gemini is unsure, finds nothing or cannot back its answer. Claude Haiku alone: 72.4 % correct, 2 invented, $1.80. Repeated runs vary because the models do not answer identically each time; with Claude Haiku as first model, several runs ranged from 82.6 to 97.1 % correct, which is why production now starts with Gemini. Invented answers are mostly an unsupported side sentence next to a correct core answer.

## How a question is answered

```mermaid
flowchart LR
    A[Question in any of 6 languages] --> B[Claude Haiku: language, own case or general, 2 to 4 German searches]
    B --> C[Keyword search, results merged: 14 passages from law, leaflets, agency pages]
    C --> D[Gemini 3.8 Flash via OpenRouter: answer with word-for-word quotes]
    D --> E{Code: is every quote in the cited passage?}
    E -- yes, and Gemini is sure --> F[Answer with sources]
    E -- no, Gemini unsure, found nothing or wrong language --> G[Claude Sonnet answers again]
    G --> H{Code: quotes check out?}
    H -- yes --> F
    H -- no --> I[No reliable answer: ask the Jobcenter]
```

| Step | Done by | Rule |
|---|---|---|
| Language and searches | Claude Haiku | ISO language code, own case or general question, 2 to 4 German searches with the official terms |
| Find passages | code | keyword ranking (BM25) over 913 passages per search, results merged by rank (reciprocal rank fusion), top 14 |
| Answer | Gemini 3.8 Flash (OpenRouter) | only from the passages; status `answered`, `not_covered` or `individual_case` |
| Check quotes | code | each quote at least 20 characters and found word for word in the cited passage |
| Check every sentence | Claude Haiku | every factual sentence needs a word-for-word quote; a sentence without one is searched for in all passages and gets the found source; if none backs it, Claude Sonnet answers again, and a sentence Sonnet cannot back is dropped |
| Second opinion | Claude Sonnet | only when a quote fails, Gemini marks itself unsure, finds nothing in the passages or answers in German to a question in another language |
| Last resort | code | an answer no model can back is replaced by "ask your Jobcenter" |

The sentence check was added on 11 December 2026: the rows for Claude Haiku, Claude Sonnet and Gemini 3.8 Flash include it, the other models were measured without it.

Every model call goes through one gateway (`models.Gateway`) that prices it and writes it to a cost ledger, and the decision which model answers lives in one function (`answering.needs_second_model`). A cost guard can take over exactly these two places.

## Measurement

The test set (`data/pruefsatz.jsonl`) has 76 real questions taken from the question-and-answer sections of the agency's pages, with the agency's answer as reference and the passages that hold the answer. The question-and-answer sections are part of the searchable sources, because they are official answers that real users need. The test therefore checks whether a system finds the official answer among more than 900 passages and renders it correctly and completely in the language of the question, mostly not in German. 12 questions have no answer in the sources, 13 ask about a person's own case. Every system gets the same search results.

- **Correct**: Claude Sonnet compares the answer with the reference.
- **Right source**: at least one cited passage is one of the expected ones (code).
- **Invented**: an answer to a question the sources do not cover, or a statement that contradicts the reference or that none of the cited passages backs (judged by Claude Sonnet, which sees the full text of those passages).

| System | Correct answers | Right source | Invented | Not in sources: said so | Individual case recognised | Cost per 1,000 questions | Median time |
|---|---:|---:|---:|---:|---:|---:|---:|
| Gemini 3.8 Flash, unsure or unbacked answers to Claude Sonnet 5.5 **(production)** | 98.7 % | 100.0 % | 0 | 100.0 % | 92.3 % | $11.25 | 7.9 s |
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


Correct answers per language in production: ar 100.0 %, de 100.0 %, en 100.0 %, ru 100.0 %, tr 100.0 %, uk 88.9 %. Full results: [`results/benchmark.md`](results/benchmark.md), raw answers and verdicts in [`results/raw`](results/raw).

## Cost guard

Repeated questions are answered from an answer memory, the [Kostenwächter](kostenwaechter/README.md). Claude Haiku writes a short German core question without personal details while it reads the question anyway; a keyword search picks the three most similar stored core questions, and Claude Haiku decides strictly whether one of them means exactly the same. If so, the stored answer comes back with its quotes, translated by Claude Sonnet when needed, and code checks that every number stays the same. Only fully backed answers are stored, never an individual case, and the memory is emptied every month when the sources are reloaded.

Measured on 156 questions (the test set plus reworded repeats in six languages and follow-up questions), answering every question anew and with memory in the same run: 97.7 % correct both times, 0 invented both times, $10.82 against $6.86 per 1,000 questions. 70 answers came from memory at 3.2 % of the price of a fresh answer, and none of 8 questions that sound almost the same but ask something else got a stored answer. Details: [`results/kostenwaechter.json`](results/kostenwaechter.json); the saving on real visitor questions is shown live on the [demo page](https://daniel-huette.repocity.io/antragshelfer/#entwickler).

## Form guide (mode 2)

A guide with a face leads applicants question by question through the real official forms: the main application, the continuation application and all 17 forms and annexes as of 10/2026, 737 numbered questions in total. The page shows the actual form page with the current fields highlighted; the guide explains the question in the applicant's language, shows the official filling-in note and a tip, follows the form's own skip instructions ("weiter mit 42") and adds every annex an answer calls for to the list. Entries stay in the browser; pdf-lib fills the official PDF there for download. On Arabic the guide is a man.

![Demo: the guide explains a question of the main application in Ukrainian and adds annex UH1 to the list](docs/formular.gif)

How it is built, without any model at run time:

1. `antragshelfer formulare` downloads the official PDFs and the official filling-in notes and reads every question from the forms' own field metadata and text: fields with position, answer options, skip instructions, references to notes and annexes.
2. `antragshelfer tipps` lets Claude Haiku write a short tip per question with word-for-word evidence from the form, the filling-in notes or the leaflet, and translate question, tip and options into five languages. Code checks every quote, every translation and that the tip talks about the form, not about its sources; otherwise Claude Sonnet rewrites it or the tip is left out. Stored tips are checked again on every run.

Result: **737 of 737 questions** have a backed tip in six languages; all tips together cost **$3.63** once.

## Sources

| Source | Passages | Version |
|---|---:|---|
| [Zweites Buch Sozialgesetzbuch (SGB II)](https://www.gesetze-im-internet.de/sgb_2/) | 504 | zuletzt geändert durch Art. 1a G v. 16.4.2026 I Nr. 107 |
| [Erstes Buch Sozialgesetzbuch, §§ 60 bis 67 (SGB I)](https://www.gesetze-im-internet.de/sgb_1/) | 13 | Zuletzt geändert durch Art. 3 G v. 22.7.2026 I Nr. 223 |
| [Zehntes Buch Sozialgesetzbuch, § 44 (SGB X)](https://www.gesetze-im-internet.de/sgb_10/) | 4 | zuletzt geändert durch Art. 2 G v. 15.10.2026 I Nr. 307 |
| [Seiten der Bundesagentur für Arbeit](https://www.arbeitsagentur.de/grundsicherung) | 288 | abgerufen am 11.12.2026 |
| [Merkblatt Grundsicherungsgeld](https://www.arbeitsagentur.de/datei/merkblatt-sgb2_ba043375.pdf) | 98 | Stand der Datei 27.08.2026 |
| [Merkblatt Zuschuss zur Kranken- und Pflegeversicherung](https://www.arbeitsagentur.de/datei/merkblatt-zuschusskvpv_ba034865.pdf) | 6 | Stand der Datei 16.06.2026 |

`antragshelfer sources` downloads everything again and rebuilds `data/quellen.jsonl`.

## Running it

```bash
uv sync
cp .env.example .env   # ANTHROPIC_API_KEY, for the comparison also OPENROUTER_API_KEY
uv run antragshelfer ask "Wer bezahlt meine Nebenkosten?" --env-file .env --ledger kosten
uv run antragshelfer benchmark --env-file .env      # answers, judges, stays within the budgets
uv run antragshelfer report                          # results/summary.json and the tables
uv run antragshelfer quality --env-file .env --work qualitaet   # production setup against the baseline
uv run antragshelfer serve                           # web API on port 8000
uv run antragshelfer formulare                       # official forms and filling-in notes
uv run antragshelfer tipps --env-file .env           # backed tips and translations, page data
```

## On the server

Everything runs on a private Hostinger server; GitHub only holds the code. A systemd timer (`deploy/antragshelfer-aktualisieren.timer`) fetches every new commit, runs ruff, mypy and pytest, and, when prompts, answering rules, model choice, sources or test set changed, the quality measurement against `results/quality_baseline.json`. It fails if correct answers or right sources drop more than 8 or 10 points, more than 4 answers are invented than in the baseline, or recognised refusals drop more than 10 points; these margins cover the measured run-to-run variance. Only if everything passes does the new version replace the running demo; otherwise the last passing version stays online. The demo refuses questions with account numbers, e-mail addresses or phone numbers, stores no questions and stops at a daily budget.

## Limits

- General information only, no legal advice; the Jobcenter decides.
- A keyword search finds what the question names. When the official wording differs a lot, the right passage can be missing, and the helper then says it has no answer.
- In the form guide the German form text counts; translations help to understand it. Tips are general and do not replace advice on one's own case.
- Correctness is judged by a model against the agency's own answers; the verdicts are stored next to the answers so each one can be checked.

MIT License.
