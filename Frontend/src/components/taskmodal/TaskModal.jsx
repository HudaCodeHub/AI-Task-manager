import { X } from "lucide-react";
import "./TaskModal.css";

export default function TaskModal({
  isOpen,
  editingTask,
  formData,
  onChange,
  onClose,
  onSubmit,
  submitting,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div className="modal-header">
          <h3>{editingTask ? "Edit Task" : "Create New Task"}</h3>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="modal-form">
          <label>
            Task Title
            <input
              type="text"
              required
              placeholder="e.g., Finish database lab"
              value={formData.title}
              onChange={(e) => onChange({ ...formData, title: e.target.value })}
            />
          </label>

          <label>
            Due Date
            <input
              type="date"
              value={formData.due_date}
              onChange={(e) =>
                onChange({ ...formData, due_date: e.target.value })
              }
            />
          </label>

          <label>
            Priority
            <select
              value={formData.priority}
              onChange={(e) =>
                onChange({ ...formData, priority: e.target.value })
              }
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>

          <label>
            Status
            <select
              value={formData.status}
              onChange={(e) =>
                onChange({ ...formData, status: e.target.value })
              }
            >
              <option value="To do">To do</option>
              <option value="In progress">In progress</option>
              <option value="Done">Done</option>
            </select>
          </label>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting
                ? "Saving..."
                : editingTask
                  ? "Update Task"
                  : "Save Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}