const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db/db.config');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: run before route handlers
app.use(cors());
app.use(express.json());

// First route: check that server and MySQL pool work
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, message: 'Server and database are connected' });
  } catch (err) {
    console.error('Health check failed:', err);
    res.status(500).json({ ok: false, error: 'Database connection failed' });
  }
});

app.get('/api/tasks', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});



// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});