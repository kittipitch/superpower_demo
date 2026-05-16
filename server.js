import express from "express";

const app = express();
app.use(express.json());

const todos = [];
let nextId = 1;

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.post("/todos", (req, res) => {
  const { text } = req.body || {};
  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "text is required" });
  }
  const todo = { id: nextId++, text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: "todo not found" });
  }
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "todo not found" });
  }
  const [removed] = todos.splice(index, 1);
  res.json(removed);
});

const PORT = process.env.PORT || 3001;

if (import.meta.main) {
  app.listen(PORT, () => {
    console.log(`superpower_demo listening on http://localhost:${PORT}`);
  });
}

export default app;
