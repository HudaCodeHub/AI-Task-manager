import { useEffect, useState } from "react";

// ============================================================================
// FEATURE 1: TASK CRUD (Independent config, API calls, and UI)
// ============================================================================
const TASK_API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function taskApiRequest(path, options) {
  const response = await fetch(`${TASK_API_BASE}${path}`, options);
  if (!response.ok) {
    throw new Error(`Task API error (${response.status})`);
  }
  if (response.status === 204) return null;
  return response.json();
}

function TaskManagerFeature() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    taskApiRequest("/api/tasks")
      .then((data) => {
        if (cancelled) return;
        setTasks(Array.isArray(data) ? data : data.tasks ?? []);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleCreateTask(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    try {
      setError("");
      const data = await taskApiRequest("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmed, completed: false }),
      });
      const created = data.task ?? data;
      setTasks((prev) => [created, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleTask(task) {
    const id = task._id ?? task.id;
    try {
      setError("");
      const data = await taskApiRequest(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });
      const updated = data.task ?? data;
      setTasks((prev) =>
        prev.map((item) => ((item._id ?? item.id) === id ? updated : item))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteTask(id) {
    try {
      setError("");
      await taskApiRequest(`/api/tasks/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((item) => (item._id ?? item.id) !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section aria-label="Task Manager">
      <h2>Tasks</h2>

      <form onSubmit={handleCreateTask} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: "0.5rem 0.75rem" }}
        />
        <button type="submit">Add</button>
      </form>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, marginTop: "1rem" }}>
          {tasks.map((task) => {
            const id = task._id ?? task.id;
            return (
              <li
                key={id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "0.5rem 0",
                  borderBottom: "1px solid #ddd",
                }}
              >
                <input
                  type="checkbox"
                  checked={Boolean(task.completed)}
                  onChange={() => handleToggleTask(task)}
                />
                <span
                  style={{
                    flex: 1,
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.title}
                </span>
                <button type="button" onClick={() => handleDeleteTask(id)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

// ============================================================================
// FEATURE 2: AI ASSISTANT (Independent config, API call, and UI)
// ============================================================================
const AI_API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AiAssistantFeature() {
  const [promptText, setPromptText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGeneratePlan(e) {
    e.preventDefault();
    const trimmed = promptText.trim();
    if (!trimmed) return;

    try {
      setError("");
      setLoading(true);
      const response = await fetch(`${AI_API_BASE}/api/ai/plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });
      if (!response.ok) {
        throw new Error(`AI API error (${response.status})`);
      }
      const data = await response.json();
      setResult(data.plan ?? data.summary ?? "");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-label="AI Assistant"
      style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #ddd" }}
    >
      <h2>AI Assistant</h2>

      <form onSubmit={handleGeneratePlan} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={promptText}
          onChange={(e) => setPromptText(e.target.value)}
          placeholder="Paste goals or tasks to organize..."
          style={{ flex: 1, padding: "0.5rem 0.75rem" }}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Plan"}
        </button>
      </form>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {result && <pre style={{ whiteSpace: "pre-wrap", marginTop: "0.75rem" }}>{result}</pre>}
    </section>
  );
}

// ============================================================================
// ROOT SHELL
// ============================================================================
export default function App() {
  return (
    <main style={{ maxWidth: 680, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>AI Task Manager</h1>
      <TaskManagerFeature />
      <AiAssistantFeature />
    </main>
  );
}