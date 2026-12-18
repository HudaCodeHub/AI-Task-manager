import express from 'express';
import pool from '../../../db/db.config.js';

// Get all tasks
const getAllTasks = async (req, res) => {
  const {status} = req.query;
if(status) {
    try {
      const [rows] = await pool.query('SELECT * FROM tasks WHERE status = ? ORDER BY id DESC', [status]);
      res.json(rows);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      res.status(500).json({ error: 'Failed to fetch tasks' });
    }
  } else {
    try{
      const [rows] = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
      res.json(rows);
    }catch(err){
      console.error('Error fetching tasks:', err);
      res.status(500).json({ error: 'Failed to fetch tasks' });
    }
  };

  try {
    const [rows] = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};


// Create a new task
const createTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [result] = await pool.query(
      'INSERT INTO tasks (title) VALUES (?)',
      [title.trim()]
    );

    const [created] = await pool.query(
      'SELECT * FROM tasks WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(created[0]);
  } catch (err) {
    console.error('Error creating task:', err);
    res.status(500).json({ error: 'Failed to create task' });
  }
};

// Update an existing task by ID
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    const [result] = await pool.query(
      `UPDATE tasks
       SET title = COALESCE(?, title),
           status = COALESCE(?, status)
       WHERE id = ?`,
      [title ?? null, status ?? null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const [updated] = await pool.query(
      'SELECT * FROM tasks WHERE id = ?',
      [id]
    );

    res.json(updated[0]);

  } catch (err) {
    console.error('Error updating task:', err);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

// Delete a task by ID
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM tasks WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted', id: Number(id) });
  } catch (err) {
    console.error('Error deleting task:', err);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

export { getAllTasks, createTask, updateTask, deleteTask };