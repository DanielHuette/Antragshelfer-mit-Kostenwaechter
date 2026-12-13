import math
import re
from collections import Counter
from collections.abc import Sequence

WORD = re.compile(r"\w+")
MIN_WORD_CHARS = 3
K1 = 1.5
B = 0.75


def words(text: str) -> list[str]:
    return [word for word in WORD.findall(text.casefold()) if len(word) >= MIN_WORD_CHARS]


def most_similar(question: str, stored: Sequence[tuple[int, str]], limit: int) -> list[int]:
    if not stored:
        return []
    documents = [Counter(words(text)) for _, text in stored]
    lengths = [sum(document.values()) for document in documents]
    average = sum(lengths) / len(lengths) or 1.0
    frequencies: Counter[str] = Counter()
    for document in documents:
        frequencies.update(document.keys())
    count = len(documents)
    scored = []
    for position, document in enumerate(documents):
        norm = K1 * (1 - B + B * lengths[position] / average)
        score = 0.0
        for word in set(words(question)):
            frequency = document.get(word, 0)
            if frequency:
                idf = math.log(1 + (count - frequencies[word] + 0.5) / (frequencies[word] + 0.5))
                score += idf * frequency * (K1 + 1) / (frequency + norm)
        if score > 0:
            scored.append((score, position))
    scored.sort(key=lambda item: (-item[0], item[1]))
    return [stored[position][0] for _, position in scored[:limit]]
