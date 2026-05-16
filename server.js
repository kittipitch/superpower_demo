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

// DELETE /todos/:id - NOT IMPLEMENTED
// This is the missing feature that /superpower will add.

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`superpower_demo listening on http://localhost:${PORT}`);
});

export default app;
