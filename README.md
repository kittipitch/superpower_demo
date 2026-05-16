# superpower_demo

Minimal TODO API used as the demo target for the `/superpower` section of the
**AI-Accelerated Software Development Workshop**.

## What's here

A tiny Bun + Express server with three working endpoints and **one missing one**:

| Endpoint | Status |
|:--|:--|
| `GET /health` | works |
| `GET /todos` | works |
| `POST /todos` | works |
| `DELETE /todos/:id` | **missing** — this is what `/superpower` will add |

## Run it

```bash
bun install
bun server.js
# server on http://localhost:3001
```

Smoke test:

```bash
curl localhost:3001/todos
curl -X POST -H "Content-Type: application/json" \
  -d '{"text":"test"}' localhost:3001/todos
curl -X DELETE localhost:3001/todos/1   # 404 — endpoint missing
```

## What you'll do in the workshop

Inside Claude Code, run:

```
/superpower "Add DELETE /todos/:id to server.js. Write tests in tests/delete.test.js first (200 on delete, 404 if missing). Atomic commit at end."
```

Two subagents (Reviewer + Implementer) write the test, fail it, implement the
route, pass tests, and create a single atomic commit. Total wall time ~3 min.

Token cost: roughly **1/5 of a GSD phase**.

## Why this exists

To demonstrate the **surgical mode** of AI-assisted development — TDD-driven,
single-task, fast — before participants meet the larger GSD framework on Day 2.
