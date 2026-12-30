import { Sparkles } from "lucide-react";
import styles from "./AiBreakdownCard.module.css";

// Replace:
// className="ai-card"       -> className={styles.aiCard}
// className="ai-header"     -> className={styles.aiHeader}
// className="ai-icon"       -> className={styles.aiIcon}
// className="ai-form"       -> className={styles.aiForm}
// className="btn-secondary" -> className={styles.btnSecondary}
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
    <section className={styles.aiCard}>
      <div className={styles.aiHeader}>
        <Sparkles size={18} className={styles.aiIcon} />
        <h2>AI Goal Breakdown</h2>
      </div>

      <form className={styles.aiForm} onSubmit={onGenerate}>
        <input
          type="text"
          placeholder="Enter a big goal (e.g., Prepare for database exam)..."
          value={goal}
          onChange={(e) => onGoalChange(e.target.value)}
        />
        <button type="submit" className={styles.btnSecondary} disabled={loading}>
          {loading ? "Generating..." : "Break Down"}
        </button>
      </form>

      {error && <div className={styles.errorBanner}>{error}</div>}

      {subtasks.length > 0 && (
        <ul className={styles.aiSuggestions}>
          {subtasks.map((sub, idx) => (
            <li key={`${sub.title}-${idx}`} className={styles.aiSuggestionItem}>
              <span>
                <strong>{sub.title}</strong> ({sub.priority || "Medium"})
              </span>
              <button
                type="button"
                className={styles.btnSmall}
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