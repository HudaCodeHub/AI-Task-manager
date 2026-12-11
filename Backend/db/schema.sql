CREATE DATABASE IF NOT EXISTS taskflow_db;
USE taskflow_db;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  due_date DATE NULL,
  priority ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
  status ENUM('To do', 'In progress', 'Done') DEFAULT 'To do',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tasks (title, due_date, priority, status) VALUES
  ('Draft project brief', '2025-04-25', 'High', 'To do'),
  ('Design dashboard layout', '2025-04-28', 'Medium', 'In progress'),
  ('Set up MySQL schema', '2025-04-30', 'Low', 'To do'),
  ('Build task API', '2025-05-02', 'High', 'In progress'),
  ('Test status filters', '2025-05-05', 'Medium', 'Done'),
  ('Write project README', '2025-05-08', 'Low', 'Done');