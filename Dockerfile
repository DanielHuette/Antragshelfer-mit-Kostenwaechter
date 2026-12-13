FROM python:3.12.12-slim AS build
COPY --from=ghcr.io/astral-sh/uv:0.13.13 /uv /bin/uv
WORKDIR /app
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy
COPY pyproject.toml uv.lock README.md ./
COPY src ./src
COPY kostenwaechter ./kostenwaechter
RUN uv sync --locked --no-dev --no-editable

FROM python:3.12.12-slim
RUN useradd --uid 10001 --no-create-home --shell /usr/sbin/nologin app
WORKDIR /app
COPY --from=build /app/.venv /app/.venv
COPY data/quellen.jsonl /app/data/quellen.jsonl
ENV PATH=/app/.venv/bin:$PATH PYTHONUNBUFFERED=1
USER app
EXPOSE 8000
CMD ["antragshelfer", "serve", "--host", "0.0.0.0", "--passages", "/app/data/quellen.jsonl", "--ledger", "/app/kosten"]
