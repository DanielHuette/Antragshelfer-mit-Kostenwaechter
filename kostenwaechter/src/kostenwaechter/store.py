import json
import sqlite3
import threading
from dataclasses import dataclass
from datetime import UTC, datetime
from decimal import Decimal
from pathlib import Path
from typing import Any

MEMORY = "memory"
SCHEMA = """
create table if not exists entries (
    id integer primary key,
    core_question text not null,
    language text not null,
    answer text not null,
    data text not null,
    created text not null
);
create table if not exists translations (
    entry_id integer not null references entries(id) on delete cascade,
    language text not null,
    answer text not null,
    primary key (entry_id, language)
);
create table if not exists requests (
    id integer primary key,
    time text not null,
    route text not null,
    cost_usd text not null
);
"""


@dataclass(frozen=True, slots=True)
class Entry:
    id: int
    core_question: str
    language: str
    answer: str
    data: dict[str, Any]


@dataclass(frozen=True, slots=True)
class Savings:
    requests: int
    from_memory: int
    spent_usd: Decimal
    without_memory_usd: Decimal

    @property
    def saved_usd(self) -> Decimal:
        return self.without_memory_usd - self.spent_usd

    @property
    def saved_share(self) -> float:
        if not self.without_memory_usd:
            return 0.0
        return float(self.saved_usd / self.without_memory_usd)


def _now() -> str:
    return datetime.now(UTC).isoformat(timespec="seconds")


class AnswerStore:
    def __init__(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        self._lock = threading.Lock()
        self._db = sqlite3.connect(path, check_same_thread=False, isolation_level=None)
        self._db.execute("pragma foreign_keys = on")
        self._db.executescript(SCHEMA)

    def close(self) -> None:
        self._db.close()

    def add(self, core_question: str, language: str, answer: str, data: dict[str, Any]) -> int:
        with self._lock:
            cursor = self._db.execute(
                "insert into entries (core_question, language, answer, data, created) "
                "values (?, ?, ?, ?, ?)",
                (core_question, language, answer, json.dumps(data, ensure_ascii=False), _now()),
            )
        if cursor.lastrowid is None:
            raise sqlite3.DatabaseError("insert into entries returned no row id")
        return cursor.lastrowid

    def core_questions(self) -> list[tuple[int, str]]:
        with self._lock:
            return list(self._db.execute("select id, core_question from entries order by id"))

    def entry(self, entry_id: int) -> Entry | None:
        with self._lock:
            row = self._db.execute(
                "select id, core_question, language, answer, data from entries where id = ?",
                (entry_id,),
            ).fetchone()
        if row is None:
            return None
        return Entry(row[0], row[1], row[2], row[3], json.loads(row[4]))

    def translation(self, entry_id: int, language: str) -> str | None:
        with self._lock:
            row = self._db.execute(
                "select answer from translations where entry_id = ? and language = ?",
                (entry_id, language),
            ).fetchone()
        return None if row is None else str(row[0])

    def add_translation(self, entry_id: int, language: str, answer: str) -> None:
        with self._lock:
            self._db.execute(
                "insert or replace into translations (entry_id, language, answer) values (?, ?, ?)",
                (entry_id, language, answer),
            )

    def clear(self) -> int:
        with self._lock:
            return self._db.execute("delete from entries").rowcount

    def log(self, route: str, cost_usd: Decimal) -> None:
        with self._lock:
            self._db.execute(
                "insert into requests (time, route, cost_usd) values (?, ?, ?)",
                (_now(), route, str(cost_usd)),
            )

    def savings(self) -> Savings:
        with self._lock:
            rows = list(self._db.execute("select route, cost_usd from requests"))
        spent = sum((Decimal(cost) for _, cost in rows), Decimal(0))
        answered = [Decimal(cost) for route, cost in rows if route != MEMORY]
        from_memory = len(rows) - len(answered)
        if not answered:
            return Savings(len(rows), from_memory, spent, spent)
        average = sum(answered, Decimal(0)) / len(answered)
        return Savings(len(rows), from_memory, spent, average * len(rows))
