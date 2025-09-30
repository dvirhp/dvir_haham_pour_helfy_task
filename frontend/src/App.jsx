// src/App.jsx
import "./styles/globals.css";
import "./styles/tasks.css";

import TaskFilter from "./components/TaskFilter.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

import { useTasks } from "./hooks/useTasks.js";

export default function App() {
  // take everything from the custom hook
  const {
    filtered,      // list of tasks after filter
    filter,        // current filter (all, completed, pending)
    setFilter,     // change filter
    loading,       // loading state
    error,         // error message if any
    editing,       // the task we are editing
    setEditing,    // set task for edit
    handleCreate,  // create new task
    handleSaveEdit,// save changes of editing task
    handleDelete,  // delete task
    handleToggle,  // toggle completed
  } = useTasks();

  return (
    <div className="container">
      <h1>Task Manager</h1>

      {/* filter toolbar */}
      <div className="toolbar">
        <TaskFilter value={filter} onChange={setFilter} />
      </div>

      {/* form: edit mode or create mode */}
      {editing ? (
        <TaskForm
          initialTask={editing}
          onSubmit={handleSaveEdit}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <TaskForm onSubmit={handleCreate} />
      )}

      {/* show loading or error */}
      {loading && <div className="card">Loading…</div>}
      {error && <div className="card error">{error}</div>}

      {/* show list of tasks only if no loading/error */}
      {!loading && !error && (
        <TaskList
          tasks={filtered}
          onEdit={setEditing}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />
      )}
    </div>
  );
}
