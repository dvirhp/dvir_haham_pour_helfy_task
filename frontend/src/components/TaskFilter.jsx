export default function TaskFilter({ value, onChange }) {
  return (
    <div className="row">
      <span className="muted">Filter:</span>
      {/* filter buttons */}
      <button 
        className="button" 
        onClick={() => onChange("all")} 
        aria-pressed={value === "all"}
      >
        All
      </button>
      <button 
        className="button" 
        onClick={() => onChange("completed")} 
        aria-pressed={value === "completed"}
      >
        Completed
      </button>
      <button 
        className="button" 
        onClick={() => onChange("pending")} 
        aria-pressed={value === "pending"}
      >
        Pending
      </button>
    </div>
  );
}
