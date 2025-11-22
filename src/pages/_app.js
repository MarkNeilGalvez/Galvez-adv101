"use client";
import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("todo"); // "todo" or "completed"

  const handleAdd = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const handleUpdate = (id, newText) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "todo" && t.completed) return false;
    if (filter === "completed" && !t.completed) return false;
    if (search && !t.text.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>Simple To‑Do App</h1>

      <div style={{ marginBottom: 10 }}>
        <input
          style={{ padding: 6, width: "70%" }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
        />
        <button style={{ marginLeft: 10 }} onClick={handleAdd}>Add</button>
      </div>

      <div style={{ marginBottom: 10 }}>
        <input
          style={{ padding: 6, width: "70%" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
        />
      </div>

      <div style={{ marginBottom: 15 }}>
        <button onClick={() => setFilter("todo")}>To Do</button>
        <button style={{ marginLeft: 10 }} onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTodos.map((t) => (
          <li key={t.id} style={{ marginBottom: 10 }}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => handleToggle(t.id)}
            />
            <input
              style={{ marginLeft: 10 }}
              value={t.text}
              onChange={(e) => handleUpdate(t.id, e.target.value)}
            />
            <button style={{ marginLeft: 10 }} onClick={() => handleDelete(t.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}