import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import app from "../server.js";

let server;
let baseUrl;

beforeAll(() => {
  server = app.listen(0);
  const { port } = server.address();
  baseUrl = `http://localhost:${port}`;
});

afterAll(() => {
  server.close();
});

async function createTodo(text) {
  const res = await fetch(`${baseUrl}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return res.json();
}

describe("DELETE /todos/:id", () => {
  test("returns 200 and removes an existing todo", async () => {
    const todo = await createTodo("to be deleted");

    const res = await fetch(`${baseUrl}/todos/${todo.id}`, { method: "DELETE" });
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.id).toBe(todo.id);
    expect(body.text).toBe("to be deleted");

    const listRes = await fetch(`${baseUrl}/todos`);
    const list = await listRes.json();
    expect(list.find((t) => t.id === todo.id)).toBeUndefined();
  });

  test("returns 404 when todo id does not exist", async () => {
    const res = await fetch(`${baseUrl}/todos/999999`, { method: "DELETE" });
    expect(res.status).toBe(404);

    const body = await res.json();
    expect(body.error).toBeDefined();
  });

  test("returns 404 when todo id is not a number", async () => {
    const res = await fetch(`${baseUrl}/todos/not-a-number`, { method: "DELETE" });
    expect(res.status).toBe(404);
  });
});
