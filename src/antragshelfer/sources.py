import io
import json
import re
import zipfile
from collections import deque
from collections.abc import Iterable, Iterator
from dataclasses import asdict, dataclass
from datetime import date
from pathlib import Path

import httpx
from bs4 import BeautifulSoup, Tag
from lxml import etree
from pypdf import PdfReader

from antragshelfer.errors import HelperError

LAW_BASE = "https://www.gesetze-im-internet.de"
BA_BASE = "https://www.arbeitsagentur.de"
BA_START = "/grundsicherung"
BA_CRAWL_DEPTH = 2
MAX_PASSAGE_CHARS = 1800
USER_AGENT = "antragshelfer/1.0 (+https://github.com/DanielHuette/Antragshelfer-mit-Kostenwaechter)"
FEEDBACK_QUESTION = "Ist der Inhalt der Seite hilfreich für Sie?"
ABSATZ_START = re.compile(r"\(([0-9]+[a-z]?)\)")
BA_PAGE = re.compile(r"/grundsicherung[a-z0-9/-]*")
SENTENCE_END = re.compile(r"(?<=[.;:])\s+")
CHAPTER_LINE = re.compile(r"([0-9]{1,2}(?:\.[0-9]{1,2}){0,2})\s+(\S.*)")
PAGE_NUMBER = re.compile(r"[0-9]{1,3}")
RUNNING_HEADER_MIN_REPEATS = 3
TRAILING_PAGE = re.compile(r"\s+[0-9]{1,3}\s*$")
CONTENTS_HEADING = "Inhaltsverzeichnis"
INDEX_HEADING = "Stichwortverzeichnis"
ANNEX = "Anlage"
EURO = "Euro"
PART_SUFFIX = re.compile(r" \(Teil [0-9]+\)$")
NUMBERED_SUFFIX = re.compile(r" \([0-9]+\)$")
SPLIT_WORD = re.compile(r"(?<=[a-zäöüß])- (?=[a-zäöüß])")


@dataclass(frozen=True, slots=True)
class LawSource:
    name: str
    title: str
    slug: str
    paragraphs: frozenset[str] | None


@dataclass(frozen=True, slots=True)
class PdfSource:
    title: str
    path: str
    pages: int
    chapters: bool


LAWS = (
    LawSource("SGB II", "Zweites Buch Sozialgesetzbuch", "sgb_2", None),
    LawSource(
        "SGB I",
        "Erstes Buch Sozialgesetzbuch, §§ 60 bis 67",
        "sgb_1",
        frozenset(f"§ {number}" for number in range(60, 68)),
    ),
    LawSource("SGB X", "Zehntes Buch Sozialgesetzbuch, § 44", "sgb_10", frozenset({"§ 44"})),
    LawSource(
        "SGB XII",
        "Zwölftes Buch Sozialgesetzbuch, Anlagen zu § 28 und § 34",
        "sgb_12",
        frozenset({"Anlage zu § 28", "Anlage zu § 34"}),
    ),
)
PDFS = (
    PdfSource("Merkblatt Grundsicherungsgeld", "/datei/merkblatt-sgb2_ba043375.pdf", 100, True),
    PdfSource(
        "Merkblatt Zuschuss zur Kranken- und Pflegeversicherung",
        "/datei/merkblatt-zuschusskvpv_ba034865.pdf",
        3,
        False,
    ),
)


@dataclass(frozen=True, slots=True)
class Passage:
    id: str
    title: str
    text: str
    url: str
    stand: str


@dataclass(frozen=True, slots=True)
class SourceSummary:
    title: str
    url: str
    stand: str
    passages: int


@dataclass(frozen=True, slots=True)
class FaqEntry:
    question: str
    answer: str
    url: str


def normalize(text: str) -> str:
    text = text.replace("\xad", "").replace("\xa0", " ")
    text = re.sub(r"(?<=[a-zäöüß])-\s*\n\s*(?=[a-zäöüß])", "", text)
    text = re.sub(r"\s+", " ", text)
    return re.sub(r" (?=[.,;:!?)])", "", text).strip()


def split_long(passage: Passage) -> list[Passage]:
    if len(passage.text) <= MAX_PASSAGE_CHARS:
        return [passage]
    parts: list[str] = []
    current = ""
    for sentence in SENTENCE_END.split(passage.text):
        if current and len(current) + len(sentence) + 1 > MAX_PASSAGE_CHARS:
            parts.append(current)
            current = sentence
        else:
            current = f"{current} {sentence}".strip()
    parts.append(current)
    return [
        Passage(f"{passage.id} (Teil {number})", passage.title, text, passage.url, passage.stand)
        for number, text in enumerate(parts, start=1)
    ]


def law_url(slug: str, paragraph: str) -> str:
    return f"{LAW_BASE}/{slug}/__{paragraph.removeprefix('§ ').strip()}.html"


def annex_url(slug: str, position: int) -> str:
    suffix = "" if position == 0 else f"_{position}"
    return f"{LAW_BASE}/{slug}/anlage{suffix}.html"


def _cell_text(entry: etree._Element) -> str:
    return SPLIT_WORD.sub("", _element_text(entry))


def latest_row(table: etree._Element, heading: str) -> str:
    header = [_cell_text(entry) for entry in table.iterfind(".//thead/row/entry")]
    rows = table.findall(".//tbody/row")
    if not header or not rows:
        return ""
    unit = f" {EURO}" if heading.endswith(f"in {EURO}") else ""
    values = [_cell_text(entry) for entry in rows[-1].iterfind("entry")]
    first, *rest = zip(header, values, strict=True)
    cells = "; ".join(
        f"{name}: {value}{unit}" if value.isdigit() else f"{name}: {value}" for name, value in rest
    )
    prefix = f"{heading}, " if heading else ""
    return f"{prefix}{first[0]} {first[1]}: {cells}."


def _annex_blocks(content: etree._Element, heading: str) -> list[str]:
    blocks: list[str] = []
    for paragraph in content.iterfind("P"):
        tables = paragraph.findall(".//table")
        if tables:
            blocks.extend(row for table in tables if (row := latest_row(table, heading)))
        elif paragraph.find("noindex") is None and (text := _element_text(paragraph)):
            blocks.append(text)
    return blocks


def _element_text(element: etree._Element) -> str:
    return normalize(" ".join(text for text in element.itertext() if isinstance(text, str)))


def law_passages(source: LawSource, xml: bytes) -> list[Passage]:
    root = etree.fromstring(xml)
    stand = next(
        (
            normalize(entry.findtext("standkommentar") or "")
            for entry in root.iterfind("norm/metadaten/standangabe")
            if entry.findtext("standtyp") == "Stand"
        ),
        "",
    )
    passages: list[Passage] = []
    annexes = 0
    for norm in root.iterfind("norm"):
        number = norm.findtext("metadaten/enbez") or ""
        if number.strip() == ANNEX:
            passages.extend(_annex_passages(source, norm, annexes, stand))
            annexes += 1
            continue
        if not number.startswith("§"):
            continue
        number = normalize(number)
        if source.paragraphs is not None and number not in source.paragraphs:
            continue
        heading = normalize(norm.findtext("metadaten/titel") or "")
        content = norm.find("textdaten/text/Content")
        if content is None:
            continue
        absaetze: list[tuple[str, str]] = []
        for paragraph in content.iterfind("P"):
            text = _element_text(paragraph)
            if not text:
                continue
            start = ABSATZ_START.match(text)
            if start:
                absaetze.append((start.group(1), text))
            elif absaetze:
                label, previous = absaetze[-1]
                absaetze[-1] = (label, f"{previous} {text}")
            else:
                absaetze.append(("", text))
        title = f"{source.name} {number} {heading}".strip()
        url = law_url(source.slug, number)
        for label, text in absaetze:
            if text in {"(weggefallen)", f"({label}) (weggefallen)"}:
                continue
            passage_id = (
                f"{source.name} {number} Abs. {label}" if label else f"{source.name} {number}"
            )
            passages.extend(split_long(Passage(passage_id, title, text, url, stand)))
    return passages


def _annex_passages(
    source: LawSource, norm: etree._Element, position: int, stand: str
) -> list[Passage]:
    titel = norm.find("metadaten/titel")
    if titel is None:
        return []
    reference = normalize(titel.text or "").strip("()")
    heading = normalize(" ".join(br.tail or "" for br in titel.iterfind("BR")))
    number = f"{ANNEX} {reference}"
    content = norm.find("textdaten/text/Content")
    if content is None or source.paragraphs is None or number not in source.paragraphs:
        return []
    passage_id = f"{source.name} {number}"
    title = f"{source.name} {number} {heading}".strip()
    url = annex_url(source.slug, position)
    return [
        part
        for index, text in enumerate(_annex_blocks(content, heading), start=1)
        for part in split_long(Passage(f"{passage_id} ({index})", title, text, url, stand))
    ]


def _is_faq(item: Tag) -> bool:
    button = item.find("button")
    if button is None:
        return False
    question = normalize(button.get_text(" "))
    return question.endswith("?") and question != FEEDBACK_QUESTION


def _block_text(element: Tag) -> str:
    return normalize(element.get_text(" "))


def _take_faqs(main: Tag, url: str) -> list[FaqEntry]:
    faqs: list[FaqEntry] = []
    for item in main.select("div.accordion-item"):
        if not _is_faq(item):
            continue
        button = item.find("button")
        panel = item.select_one(".accordion-collapse, .accordion-body")
        if isinstance(button, Tag) and panel is not None:
            faqs.append(FaqEntry(_block_text(button), _block_text(panel), url))
        item.decompose()
    return faqs


def ba_page(html: str, path: str, stand: str) -> tuple[list[Passage], list[FaqEntry]]:
    soup = BeautifulSoup(html, "lxml")
    main = soup.find("main")
    if not isinstance(main, Tag):
        return [], []
    heading = main.find("h1")
    page_title = _block_text(heading) if isinstance(heading, Tag) else path
    url = f"{BA_BASE}{path}"
    faqs = _take_faqs(main, url)
    for unwanted in main.select("script, style, nav, noscript, form, .sr-only"):
        unwanted.decompose()
    sections: list[tuple[str, list[str]]] = [(page_title, [])]
    for element in main.find_all(["h2", "h3", "p", "li", "td"]):
        if element.find_parent(["li", "td", "p"]) is not None:
            continue
        text = _block_text(element)
        if not text:
            continue
        if text == FEEDBACK_QUESTION:
            break
        if element.name == "h2":
            sections.append((text, []))
        else:
            sections[-1][1].append(text)
    passages: list[Passage] = []
    for section, texts in sections:
        body = " ".join(texts)
        if len(body) < 80:
            continue
        passage = Passage(f"BA: {page_title} – {section}", page_title, body, url, stand)
        passages.extend(split_long(passage))
    for faq in faqs:
        text = f"{faq.question} {faq.answer}"
        passage = Passage(f"BA: {page_title} – Frage: {faq.question}", page_title, text, url, stand)
        passages.extend(split_long(passage))
    return passages, faqs


def _chapter_key(number: str) -> tuple[int, ...]:
    return tuple(int(part) for part in number.split("."))


def _pdf_stand(reader: PdfReader) -> str:
    changed = reader.metadata.modification_date if reader.metadata else None
    if changed is None:
        raise HelperError("PDF has no modification date")
    return f"Stand der Datei {changed:%d.%m.%Y}"


def table_of_contents(lines: list[str]) -> dict[str, str]:
    entries: dict[str, str] = {}
    current = ""
    for line in lines:
        heading = CHAPTER_LINE.fullmatch(line)
        if heading:
            current = heading.group(1)
            entries[current] = heading.group(2)
        elif current and not TRAILING_PAGE.search(entries[current]):
            entries[current] = f"{entries[current]} {line}"
    return {
        number: normalize(TRAILING_PAGE.sub("", title.replace("-\n", "")))
        for number, title in entries.items()
    }


def chapter_passages(
    source: PdfSource, contents: list[str], lines: list[str], stand: str
) -> list[Passage]:
    titles = table_of_contents(contents)
    repeats: dict[str, int] = {}
    for line in lines:
        repeats[line] = repeats.get(line, 0) + 1
    chapters: list[tuple[str, list[str]]] = []
    last_key: tuple[int, ...] = ()
    for line in lines:
        if line.startswith(INDEX_HEADING):
            break
        if PAGE_NUMBER.fullmatch(line) or repeats[line] >= RUNNING_HEADER_MIN_REPEATS:
            continue
        heading = CHAPTER_LINE.fullmatch(line)
        if heading and heading.group(1) in titles:
            key = _chapter_key(heading.group(1))
            if key > last_key:
                last_key = key
                chapters.append((f"Kapitel {heading.group(1)} {titles[heading.group(1)]}", []))
                continue
        if chapters:
            chapters[-1][1].append(line)
    url = f"{BA_BASE}{source.path}"
    passages: list[Passage] = []
    for chapter, body in chapters:
        text = normalize("\n".join(body))
        if len(text) < 80:
            continue
        passage = Passage(f"{source.title}, {chapter}", source.title, text, url, stand)
        passages.extend(split_long(passage))
    return passages


def _lines(pages: list[str]) -> list[str]:
    return [line.strip() for page in pages for line in page.splitlines() if line.strip()]


def pdf_passages(source: PdfSource, content: bytes) -> list[Passage]:
    reader = PdfReader(io.BytesIO(content))
    stand = _pdf_stand(reader)
    pages = [page.extract_text() for page in reader.pages[: source.pages]]
    if source.chapters:
        contents = [page for page in pages if CONTENTS_HEADING in page]
        body = [page for page in pages if CONTENTS_HEADING not in page]
        return chapter_passages(source, _lines(contents), _lines(body), stand)
    url = f"{BA_BASE}{source.path}"
    passages: list[Passage] = []
    for number, page in enumerate(pages, start=1):
        passage = Passage(
            f"{source.title}, Seite {number}", source.title, normalize(page), url, stand
        )
        passages.extend(split_long(passage))
    return passages


def drop_repeated(passages: Iterable[Passage]) -> list[Passage]:
    seen_texts: set[str] = set()
    seen_ids: dict[str, int] = {}
    unique: list[Passage] = []
    for passage in passages:
        if passage.text in seen_texts:
            continue
        seen_texts.add(passage.text)
        count = seen_ids.get(passage.id, 0) + 1
        seen_ids[passage.id] = count
        passage_id = passage.id if count == 1 else f"{passage.id} ({count})"
        unique.append(Passage(passage_id, passage.title, passage.text, passage.url, passage.stand))
    return unique


def _get(client: httpx.Client, url: str) -> httpx.Response:
    response = client.get(url)
    if response.is_error:
        raise HelperError(f"status {response.status_code} from {url}")
    return response


def crawl_ba(client: httpx.Client) -> dict[str, str]:
    pages: dict[str, str] = {}
    queue: deque[tuple[str, int]] = deque([(BA_START, 0)])
    while queue:
        path, depth = queue.popleft()
        if path in pages:
            continue
        pages[path] = _get(client, f"{BA_BASE}{path}").text
        if depth >= BA_CRAWL_DEPTH:
            continue
        for link in re.findall(
            r'href="(?:https://www\.arbeitsagentur\.de)?([^"#?]+)"', pages[path]
        ):
            if BA_PAGE.fullmatch(link):
                queue.append((link.rstrip("/"), depth + 1))
    return dict(sorted(pages.items()))


def law_xml(client: httpx.Client, slug: str) -> bytes:
    archive = zipfile.ZipFile(io.BytesIO(_get(client, f"{LAW_BASE}/{slug}/xml.zip").content))
    names = [name for name in archive.namelist() if name.endswith(".xml")]
    if len(names) != 1:
        raise HelperError(f"expected one XML file for {slug}, found {names}")
    return archive.read(names[0])


def collect(client: httpx.Client, today: date) -> tuple[list[Passage], list[FaqEntry]]:
    stand = f"abgerufen am {today:%d.%m.%Y}"
    passages: list[Passage] = []
    faqs: list[FaqEntry] = []
    for law in LAWS:
        passages.extend(law_passages(law, law_xml(client, law.slug)))
    for path, html in crawl_ba(client).items():
        page_passages, page_faqs = ba_page(html, path, stand)
        passages.extend(page_passages)
        faqs.extend(page_faqs)
    for pdf in PDFS:
        passages.extend(pdf_passages(pdf, _get(client, f"{BA_BASE}{pdf.path}").content))
    return drop_repeated(passages), faqs


def law_of(passage_id: str) -> str | None:
    return next((law.name for law in LAWS if passage_id.startswith(f"{law.name} ")), None)


def legal_reference(passage_id: str) -> str | None:
    law = law_of(passage_id)
    if law is None:
        return None
    reference = NUMBERED_SUFFIX.sub("", PART_SUFFIX.sub("", passage_id.removeprefix(f"{law} ")))
    return f"{reference} {law}"


def summarize(passages: Iterable[Passage]) -> list[SourceSummary]:
    laws = {law.name: law for law in LAWS}
    groups: dict[str, SourceSummary] = {}
    for passage in passages:
        if passage.id.startswith("BA: "):
            key, title, url = "BA", "Seiten der Bundesagentur für Arbeit", f"{BA_BASE}{BA_START}"
        elif law_name := law_of(passage.id):
            law = laws[law_name]
            key, title, url = law.name, f"{law.title} ({law.name})", f"{LAW_BASE}/{law.slug}/"
        else:
            key, title, url = passage.title, passage.title, passage.url
        known = groups.get(key)
        count = 1 if known is None else known.passages + 1
        groups[key] = SourceSummary(title, url, passage.stand, count)
    return list(groups.values())


def write_jsonl(rows: Iterable[Passage | FaqEntry], path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(".tmp")
    with temporary.open("w", encoding="utf-8") as handle:
        for row in rows:
            handle.write(json.dumps(asdict(row), ensure_ascii=False) + "\n")
    temporary.replace(path)


def read_passages(path: Path) -> Iterator[Passage]:
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            yield Passage(**json.loads(line))


def fetch(passages_path: Path, faq_path: Path, today: date) -> tuple[int, int]:
    headers = {"User-Agent": USER_AGENT}
    with httpx.Client(timeout=60, follow_redirects=True, headers=headers) as client:
        passages, faqs = collect(client, today)
    write_jsonl(passages, passages_path)
    write_jsonl(faqs, faq_path)
    return len(passages), len(faqs)
