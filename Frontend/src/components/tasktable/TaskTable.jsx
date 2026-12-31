import { Search, Filter, Pencil, Trash2 } from "lucide-react";
import "./TaskTable.css";

function formatDate(dateString) {
  if (!dateString) return "No due date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TaskTable({
  tasks,
  loading,
  error,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onPriorityChange,
  onStatusChange,
  onEditTask,
  onDeleteTask,
}) {
  return (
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
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="filter-box">
            <Filter size={15} />
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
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
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td className="task-title">{task.title}</td>
                <td className="muted-cell">{formatDate(task.due_date)}</td>
                <td>
                  <select
                    className={`select-badge priority-${task.priority.toLowerCase()}`}
                    value={task.priority}
                    onChange={(e) => onPriorityChange(task, e.target.value)}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </td>
                <td>
                  <select
                    className={`select-badge status-${task.status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    value={task.status}
                    onChange={(e) => onStatusChange(task, e.target.value)}
                  >
                    <option value="To do">To do</option>
                    <option value="In progress">In progress</option>
                    <option value="Done">Done</option>
                  </select>
                </td>
                <td className="actions-cell">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Edit ${task.title}`}
                    onClick={() => onEditTask(task)}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn danger"
                    aria-label={`Delete ${task.title}`}
                    onClick={() => onDeleteTask(task.id)}
                  >
                    <Trash2 size={16} />
                  </button>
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
  );
}