from decimal import Decimal
from pathlib import Path

import pytest

from kostenwaechter import MEMORY, AnswerStore, Kostenwaechter, Reply
from kostenwaechter.facts import same_numbers
from kostenwaechter.guard import MATCH_TASK, TRANSLATE_TASK, json_field
from kostenwaechter.similar import most_similar

MATCH_COST = Decimal("0.0002")
TRANSLATE_COST = Decimal("0.0004")


class Model:
    def __init__(self, match: str, translation: str = '{"answer": ""}') -> None:
        self.match = match
        self.translation = translation
        self.calls: list[tuple[str, str]] = []

    def __call__(self, task: str, system: str, user: str) -> Reply:
        self.calls.append((task, user))
        if task == MATCH_TASK:
            return Reply(self.match, MATCH_COST)
        return Reply(self.translation, TRANSLATE_COST)


@pytest.fixture
def store(tmp_path: Path) -> AnswerStore:
    return AnswerStore(tmp_path / "speicher.sqlite3")


def remembered(store: AnswerStore, model: Model) -> Kostenwaechter:
    guard = Kostenwaechter(store, model)
    guard.remember(
        "Wer zahlt die Nebenkosten der Mietwohnung?",
        "de",
        "Das Jobcenter übernimmt angemessene Nebenkosten ab 1.000 Euro nach 6 Monaten.",
        {"sources": ["sgb2-22"]},
    )
    guard.remember("Muss ich eine Erbschaft melden?", "de", "Ja, sofort.", {})
    return guard


def test_empty_store_needs_no_model_call(store: AnswerStore) -> None:
    model = Model('{"match": 1}')
    result = Kostenwaechter(store, model).lookup("Wer zahlt die Nebenkosten?", "de")
    assert result.entry is None
    assert result.cost_usd == 0
    assert model.calls == []


def test_unrelated_question_needs_no_model_call(store: AnswerStore) -> None:
    model = Model('{"match": 1}')
    result = remembered(store, model).lookup("Gilt das für Studierende?", "de")
    assert result.entry is None
    assert model.calls == []


def test_same_meaning_in_same_language_returns_stored_answer(store: AnswerStore) -> None:
    model = Model('{"match": 1}')
    result = remembered(store, model).lookup("Wer bezahlt Nebenkosten der Wohnung?", "de")
    assert result.entry is not None
    assert result.entry.data == {"sources": ["sgb2-22"]}
    assert result.answer.startswith("Das Jobcenter")
    assert result.cost_usd == MATCH_COST
    assert [task for task, _ in model.calls] == [MATCH_TASK]


@pytest.mark.parametrize("decision", ['{"match": null}', '{"match": 0}', '{"match": 4}', "kaputt"])
def test_no_clear_match_is_a_miss(store: AnswerStore, decision: str) -> None:
    result = remembered(store, Model(decision)).lookup("Wer zahlt Nebenkosten?", "de")
    assert result.entry is None
    assert result.cost_usd == MATCH_COST


def test_boolean_match_is_a_miss(store: AnswerStore) -> None:
    result = remembered(store, Model('{"match": true}')).lookup("Wer zahlt Nebenkosten?", "de")
    assert result.entry is None


def test_other_language_is_translated_once(store: AnswerStore) -> None:
    translation = '{"answer": "Jobcenter оплачує витрати від 1 000 євро через 6 місяців."}'
    model = Model('{"match": 1}', translation)
    guard = remembered(store, model)
    first = guard.lookup("Wer zahlt Nebenkosten?", "uk")
    second = guard.lookup("Wer zahlt Nebenkosten?", "uk")
    assert first.answer == second.answer
    assert first.answer.startswith("Jobcenter")
    assert first.cost_usd == MATCH_COST + TRANSLATE_COST
    assert second.cost_usd == MATCH_COST
    assert [task for task, _ in model.calls] == [MATCH_TASK, TRANSLATE_TASK, MATCH_TASK]


def test_translation_with_changed_number_is_a_miss(store: AnswerStore) -> None:
    model = Model('{"match": 1}', '{"answer": "from 1,000 euros after 3 months"}')
    guard = remembered(store, model)
    result = guard.lookup("Wer zahlt Nebenkosten?", "en")
    assert result.entry is None
    assert result.cost_usd == MATCH_COST + TRANSLATE_COST
    assert store.translation(1, "en") is None


@pytest.mark.parametrize("translation", ['{"answer": "   "}', '{"text": "x"}', "kaputt"])
def test_unusable_translation_is_a_miss(store: AnswerStore, translation: str) -> None:
    result = remembered(store, Model('{"match": 1}', translation)).lookup("Nebenkosten?", "en")
    assert result.entry is None


def test_clear_removes_answers_and_translations_but_keeps_the_cost_log(
    store: AnswerStore,
) -> None:
    guard = remembered(store, Model('{"match": 1}'))
    store.add_translation(1, "en", "x")
    guard.record(MEMORY, Decimal("0.001"))
    assert store.clear() == 2
    assert store.core_questions() == []
    assert store.translation(1, "en") is None
    assert store.savings().requests == 1


def test_savings_compare_with_average_answered_request(store: AnswerStore) -> None:
    guard = Kostenwaechter(store, Model("{}"))
    guard.record("model", Decimal("0.010"))
    guard.record("model", Decimal("0.020"))
    guard.record(MEMORY, Decimal("0.001"))
    guard.record(MEMORY, Decimal("0.001"))
    savings = store.savings()
    assert savings.requests == 4
    assert savings.from_memory == 2
    assert savings.spent_usd == Decimal("0.032")
    assert savings.without_memory_usd == Decimal("0.060")
    assert savings.saved_usd == Decimal("0.028")
    assert savings.saved_share == pytest.approx(0.4667, abs=1e-4)


def test_savings_without_answered_requests_are_zero(store: AnswerStore) -> None:
    assert store.savings().saved_share == 0.0
    store.log(MEMORY, Decimal("0.001"))
    assert store.savings().saved_usd == 0


def test_store_survives_reopening(tmp_path: Path) -> None:
    path = tmp_path / "speicher.sqlite3"
    first = AnswerStore(path)
    first.add("Frage?", "de", "Antwort.", {"a": "ä"})
    first.close()
    entry = AnswerStore(path).entry(1)
    assert entry is not None
    assert entry.data == {"a": "ä"}


@pytest.mark.parametrize(
    ("original", "translated", "same"),
    [
        ("ab 1.000 Euro nach 6 Monaten", "from 1,000 euros after 6 months", True),
        ("2,5 Prozent", "2.5 percent", True),
        ("ab 1.000 Euro", "от 1 000 евро", True),
        ("§ 22 Absatz 1", "مادة ٢٢ فقرة ١", True),
        ("nach 6 Monaten", "after six months", False),
        ("nach 6 Monaten", "after 3 months", False),
        ("6 und 6", "6", False),
    ],
)
def test_same_numbers(original: str, translated: str, same: bool) -> None:
    assert same_numbers(original, translated) is same


def test_most_similar_ranks_and_limits() -> None:
    stored = [(1, "Wer zahlt die Miete?"), (2, "Wer zahlt die Heizkosten der Wohnung?"), (3, "x")]
    assert most_similar("Heizkosten der Wohnung", stored, 3) == [2]
    assert most_similar("zahlt", stored, 1) == [1]
    assert most_similar("zahlt", [], 3) == []


def test_json_field_finds_object_after_text() -> None:
    assert json_field('Ergebnis: {"match": 2}', "match") == 2
    with pytest.raises(ValueError, match="no JSON"):
        json_field("nichts", "match")


def test_translation_can_use_a_stronger_model(store: AnswerStore) -> None:
    matcher = Model('{"match": 1}')
    translator = Model("{}", '{"answer": "from 1,000 euros after 6 months"}')
    guard = Kostenwaechter(store, matcher, translator)
    guard.remember("Wer zahlt Nebenkosten?", "de", "ab 1.000 Euro nach 6 Monaten", {})
    result = guard.lookup("Wer zahlt Nebenkosten?", "en")
    assert result.answer == "from 1,000 euros after 6 months"
    assert [task for task, _ in matcher.calls] == [MATCH_TASK]
    assert [task for task, _ in translator.calls] == [TRANSLATE_TASK]
