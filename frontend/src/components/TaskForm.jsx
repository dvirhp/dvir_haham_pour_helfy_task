import { useEffect, useState } from "react";

// empty task object for initial state
const empty = { title: "", description: "", priority: "medium" };

export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState(null);

  // fill form when editing, reset when adding new
  useEffect(() => {
    setForm(
      initialTask
        ? {
            title: initialTask.title || "",
            description: initialTask.description || "",
            priority: initialTask.priority || "medium",
          }
        : empty
    );
    setError(null);
  }, [initialTask]);

  // update form state when input changes
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  // handle form submit
  function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    onSubmit(form);
  }

  return (
    <form className="card" onSubmit={submit}>
      <h3>{initialTask ? "Edit Task" : "Add Task"}</h3>

      {/* show error message if any */}
      {error && <div className="error">{error}</div>}

      <div className="row">
        <input
          className="input"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />
        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </div>

      <textarea
        className="input"
        rows={3}
        name="description"
        placeholder="Description (optional)"
        value={form.description}
        onChange={handleChange}
      />

      <div className="row" style={{ justifyContent: "flex-end" }}>
        {onCancel && (
          <button type="button" className="button" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button className="button" type="submit">
          {initialTask ? "Save" : "Create"}
        </button>
      </div>
    </form>
  );
}
