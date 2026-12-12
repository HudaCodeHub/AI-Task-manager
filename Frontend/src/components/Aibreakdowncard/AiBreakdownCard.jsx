import { Sparkles } from "lucide-react";

export default function AiBreakdownCard({
  goal,
  onGoalChange,
  onGenerate,
  loading,
  error,
  subtasks,
  onSaveSubtask,
}) {
  return (
    <section className="ai-card">
      <div className="ai-header">
        <Sparkles size={18} className="ai-icon" />
        <h2>AI Goal Breakdown</h2>
      </div>

      <form className="ai-form" onSubmit={onGenerate}>
        <input
          type="text"
          placeholder="Enter a big goal (e.g., Prepare for database exam)..."
          value={goal}
          onChange={(e) => onGoalChange(e.target.value)}
        />
        <button type="submit" className="btn-secondary" disabled={loading}>
          {loading ? "Generating..." : "Break Down"}
        </button>
      </form>

      {error && <div className="error-banner">{error}</div>}

      {subtasks.length > 0 && (
        <ul className="ai-suggestions">
          {subtasks.map((sub, idx) => (
            <li key={`${sub.title}-${idx}`} className="ai-suggestion-item">
              <span>
                <strong>{sub.title}</strong> ({sub.priority || "Medium"})
              </span>
              <button
                type="button"
                className="btn-small"
                onClick={() => onSaveSubtask(sub)}
              >
                Add Task
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}