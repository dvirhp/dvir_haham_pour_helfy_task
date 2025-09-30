// Small badge to show task priority
function PriorityBadge({ p }) {
  const cls =
    p === "high"
      ? "badge high"
      : p === "medium"
      ? "badge medium"
      : "badge low";
  return <span className={cls}>{p}</span>;
}

// helper function to cut long text
function truncate(text, max) {
  if (!text) return "";
  return text.length > max ? text.slice(0, max) + "..." : text;
}

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <div className="carousel-item">
      <div className="item-head">
        {/* title with line-through if task is done */}
        <strong
          style={{
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {truncate(task.title, 25)}
        </strong>
        <PriorityBadge p={task.priority} />
      </div>

      {/* short description */}
      <div className="muted" style={{ marginBottom: ".5rem" }}>
        {task.description ? truncate(task.description, 15) : "—"}
      </div>

      {/* creation date */}
      <div className="muted" style={{ fontSize: ".8rem" }}>
        Created: {new Date(task.createdAt).toLocaleString()}
      </div>

      {/* action buttons */}
      <div className="item-actions" style={{ marginTop: ".75rem" }}>
        <button className="button" onClick={() => onToggle(task.id)}>
          {task.completed ? "Mark Pending" : "Mark Done"}
        </button>
        <button className="button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="button danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
