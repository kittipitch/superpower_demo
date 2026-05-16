# CLAUDE.md — superpower_demo

Tiny TODO API. Bun + Express. Port 3001.

Three endpoints work: `GET /health`, `GET /todos`, `POST /todos`.

**Missing**: `DELETE /todos/:id` — return 200 with deleted todo, or 404 if not found.

Run inside Claude Code:

```
/superpower "Add DELETE /todos/:id to server.js. Write tests in tests/delete.test.js first (200 on delete, 404 if missing). Atomic commit at end."
```

That's it. One atomic commit. ~3 min wall time.
