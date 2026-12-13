import re
import unicodedata
from collections import Counter

NUMBER = re.compile(r"\d+(?:[.,   ]\d{3})*(?:[.,]\d+)?")
SEPARATORS = re.compile(r"[.,   ]")


def ascii_digits(text: str) -> str:
    return "".join(
        str(unicodedata.decimal(char)) if char.isdecimal() and not char.isascii() else char
        for char in text
    )


def numbers(text: str) -> Counter[str]:
    found = NUMBER.findall(ascii_digits(text))
    return Counter(SEPARATORS.sub("", number) for number in found)


def same_numbers(original: str, translated: str) -> bool:
    return numbers(original) == numbers(translated)
