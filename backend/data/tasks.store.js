// data/tasks.store.js
// simple in-memory store for tasks

let tasks = [];
let nextId = 1;

// create a new task
export function createTask({ title, description, priority }) {
  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    completed: false,
    createdAt: new Date().toISOString(),
    priority,
  };
  tasks.push(newTask);
  return newTask;
}

// return all tasks
export function listTasks() {
  return tasks;
}

// find a task by id
export function findTaskById(id) {
  return tasks.find((t) => t.id === id);
}

// update a task by id
export function updateTaskById(id, updates) {
  const task = findTaskById(id);
  if (!task) return null;

  // only update allowed fields
  const allowed = ["title", "description", "priority", "completed"];
  for (const key of allowed) {
    if (updates[key] !== undefined) {
      task[key] = updates[key];
    }
  }
  return task;
}

// delete a task by id
export function deleteTaskById(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  return tasks.splice(index, 1)[0];
}

// toggle completion status
export function toggleTaskById(id) {
  const task = findTaskById(id);
  if (!task) return null;
  task.completed = !task.completed;
  return task;
}

// check duplicate title (case-insensitive)
export function isDuplicateTitle(title, excludeId = null) {
  if (!title) return false;
  const normalized = String(title).trim().toLowerCase();
  return tasks.some(
    (t) => t.title.toLowerCase() === normalized && t.id !== excludeId
  );
}
