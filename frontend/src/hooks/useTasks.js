// src/hooks/useTasks.js
import { useEffect, useMemo, useRef, useState } from "react";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "../services/tasks.js";

export function useTasks() {
  // main state
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");   // "all" | "completed" | "pending"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);  // task object or null

  // avoid running load() twice on first render (dev StrictMode can double-invoke)
  const didInit = useRef(false);

  // normalize different error shapes to a readable message
  function getErrorMessage(e) {
    return e.response?.data?.message || e.message || "Something went wrong";
  }

  // fetch tasks from server
  async function load() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getAllTasks();
      setTasks(data || []);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  // initial load once
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    load();
  }, []);

  // derive a filtered list from tasks + filter
  const filtered = useMemo(() => {
    if (filter === "completed") return tasks.filter((t) => t.completed);
    if (filter === "pending")   return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  // create new task
  async function handleCreate(form) {
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description?.trim() || "",
        priority: form.priority,
      };
      await createTask(payload);
      await load(); // refresh list
    } catch (e) {
      alert(getErrorMessage(e));
    }
  }

  // save changes to the task currently in "editing"
  async function handleSaveEdit(form) {
    if (!editing) return;
    try {
      await updateTask(editing.id, {
        title: form.title.trim(),
        description: form.description?.trim() || "",
        priority: form.priority,
        completed: editing.completed,
      });
      await load();      // refresh list
      setEditing(null);  // exit edit mode
    } catch (e) {
      alert(getErrorMessage(e));
    }
  }

  // delete a task by id (with confirm)
  async function handleDelete(id) {
    if (!confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      await load(); // refresh list
    } catch (e) {
      alert(getErrorMessage(e));
    }
  }

  // toggle completed flag by id
  async function handleToggle(id) {
    try {
      await toggleTask(id);
      await load(); // refresh list
    } catch (e) {
      alert(getErrorMessage(e));
    }
  }

  return {
    tasks,
    filtered,
    filter,
    setFilter,
    loading,
    error,
    editing,
    setEditing,
    handleCreate,
    handleSaveEdit,
    handleDelete,
    handleToggle,
  };
}
