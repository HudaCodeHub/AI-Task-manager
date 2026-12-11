import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db/db.config.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check & DB connection test
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, message: "Server and MySQL are connected" });
  } catch (err) {
    console.error("DB health check failed:", err);
    res.status(500).json({ ok: false, error: "Database connection failed" });
  }
});

// GET all tasks (supports optional ?status= and ?search= query params)
app.get("/api/tasks", async (req, res) => {
  try {
    const { status, search } = req.query;
    let sql = "SELECT * FROM tasks WHERE 1=1";
    const params = [];

    if (status && status !== "All") {
      sql += " AND status = ?";
      params.push(status);
    }

    if (search && search.trim() !== "") {
      sql += " AND title LIKE ?";
      params.push(`%${search.trim()}%`);
    }

    sql += " ORDER BY id ASC";

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// POST create a new task
app.post("/api/tasks", async (req, res) => {
  try {
    const { title, due_date, priority, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Task title is required" });
    }

    const [result] = await pool.query(
      `INSERT INTO tasks (title, due_date, priority, status)
       VALUES (?, ?, ?, ?)`,
      [
        title.trim(),
        due_date || null,
        priority || "Medium",
        status || "To do",
      ]
    );

    const [createdRows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json(createdRows[0]);
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

// PUT update a task
app.put("/api/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, due_date, priority, status } = req.body;

    const [existing] = await pool.query("SELECT * FROM tasks WHERE id = ?", [
      id,
    ]);
    if (existing.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    const current = existing[0];
    const nextTitle = title !== undefined ? title.trim() : current.title;
    const nextDueDate = due_date !== undefined ? due_date || null : current.due_date;
    const nextPriority = priority !== undefined ? priority : current.priority;
    const nextStatus = status !== undefined ? status : current.status;

    await pool.query(
      `UPDATE tasks
       SET title = ?, due_date = ?, priority = ?, status = ?
       WHERE id = ?`,
      [nextTitle, nextDueDate, nextPriority, nextStatus, id]
    );

    const [updatedRows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [
      id,
    ]);

    res.json(updatedRows[0]);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// DELETE a task
app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM tasks WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted", id: Number(id) });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});