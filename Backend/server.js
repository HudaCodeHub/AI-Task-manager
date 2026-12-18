import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db/db.config.js';
import taskRoutes from './src/api/routes/task.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Task routes
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');

    res.json({
      ok: true,
      message: 'Server and database are connected'
    });

  } catch (err) {
    console.error('Health check failed:', err);

    res.status(500).json({
      ok: false,
      error: 'Database connection failed'
    });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});