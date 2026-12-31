import { CheckSquare, Home, ListTodo, CheckCircle2 } from "lucide-react";
import "./Sidebar.css";

export default function Sidebar({ activeNav, onSelectNav }) {
  return (
    <aside className="sidebar">
      <div>
        <div className="brand">
          <div className="brand-icon">
            <CheckSquare size={18} color="#ffffff" />
          </div>
          <span className="brand-name">Taskflow</span>
        </div>

        <nav className="nav-list">
          <button
            type="button"
            className={`nav-item ${activeNav === "Overview" ? "active" : ""}`}
            onClick={() => onSelectNav("Overview")}
          >
            <Home size={18} />
            <span>Overview</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeNav === "My Tasks" ? "active" : ""}`}
            onClick={() => onSelectNav("My Tasks")}
          >
            <ListTodo size={18} />
            <span>My Tasks</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeNav === "Completed" ? "active" : ""}`}
            onClick={() => onSelectNav("Completed")}
          >
            <CheckCircle2 size={18} />
            <span>Completed</span>
          </button>
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="avatar">HB</div>
        <span className="user-name">Hasna Baherdin</span>
      </div>
    </aside>
  );
}