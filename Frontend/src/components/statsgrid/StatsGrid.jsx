import { ClipboardList, Clock, CheckCircle2 } from "lucide-react";
import "./StatsGrid.css";

export default function StatsGrid({ totalCount, inProgressCount, completedCount }) {
  return (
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
  );
}