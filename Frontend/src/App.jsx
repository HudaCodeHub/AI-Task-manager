import { useEffect, useState } from "react";
import {
  CheckSquare,
  Home,
  ListTodo,
  CheckCircle2,
  ClipboardList,
  Clock,
  Search,
  Filter,
  Plus,
} from "lucide-react";
import { getTasks } from "./services/api";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [activeNav, setActiveNav] = useState("Overview");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true);
        setError("");

        const params = {};
        if (activeNav === "Completed") {
          params.status = "Done";
        } else if (statusFilter !== "All") {
          params.status = statusFilter;
        }

        if (search.trim() !== "") {
          params.search = search.trim();
        }

        const response = await getTasks(params);
        setTasks(response.data);
      } catch (err) {
        console.error("Error loading tasks:", err);
        setError("Could not connect to backend server on port 5000.");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, [activeNav, statusFilter, search]);

  const totalCount = tasks.length;
  const inProgressCount = tasks.filter((t) => t.status === "In progress").length;
  const completedCount = tasks.filter((t) => t.status === "Done").length;

  function formatDate(dateString) {
    if (!dateString) return "No due date";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <CheckSquare size={18} color="#ffffff" />
          </div>
          <span className="brand-name">Taskflow</span>
        </div>

        <nav className="nav-list">
          <button
            className={`nav-item ${activeNav === "Overview" ? "active" : ""}`}
            onClick={() => {
              setActiveNav("Overview");
              setStatusFilter("All");
            }}
          >
            <Home size={18} />
            <span>Overview</span>
          </button>

          <button
            className={`nav-item ${activeNav === "My Tasks" ? "active" : ""}`}
            onClick={() => {
              setActiveNav("My Tasks");
              setStatusFilter("All");
            }}
          >
            <ListTodo size={18} />
            <span>My Tasks</span>
          </button>

          <button
            className={`nav-item ${activeNav === "Completed" ? "active" : ""}`}
            onClick={() => setActiveNav("Completed")}
          >
            <CheckCircle2 size={18} />
            <span>Completed</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">HB</div>
          <span className="user-name">Hasna Baherdin</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <div>
            <h1>Task Manager</h1>
            <p className="subtitle">Organize your work and see what&apos;s due next.</p>
          </div>

          <button className="btn-primary" type="button">
            <Plus size={18} />
            <span>New task</span>
          </button>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <ClipboardList size={20} />
            </div>
            <div>
              <div className="stat-label">Total tasks</div>
              <div className="stat-value">{totalCount}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Clock size={20} />
            </div>
            <div>
              <div className="stat-label">In progress</div>
              <div className="stat-value">{inProgressCount}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div className="stat-label">Completed</div>
              <div className="stat-value">{completedCount}</div>
            </div>
          </div>
        </section>

        <section className="table-card">
          <div className="table-toolbar">
            <h2>My Tasks</h2>

            <div className="toolbar-controls">
              <div className="search-box">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-box">
                <Filter size={15} />
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setActiveNav("My Tasks");
                    setStatusFilter(e.target.value);
                  }}
                >
                  <option value="All">Status</option>
                  <option value="To do">To do</option>
                  <option value="In progress">In progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>
          </div>

          {error && <div className="error-banner">{error}</div>}

          {loading ? (
            <p className="empty-state">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="empty-state">No tasks found.</p>
          ) : (
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Due date</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td className="task-title">{task.title}</td>
                    <td className="muted-cell">{formatDate(task.due_date)}</td>
                    <td>
                      <span
                        className={`badge priority-${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge status-${task.status
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="table-footer">
            Showing {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </div>
        </section>
      </main>
    </div>
  );
}