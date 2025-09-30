// controllers/tasks.controller.js
// controller functions for tasks API

import {
  createTask,
  listTasks,
  updateTaskById,
  deleteTaskById,
  toggleTaskById,
  isDuplicateTitle
} from "../data/tasks.store.js";

// GET /api/tasks
export function getAllTasks(req, res, next) {
  try {
    res.json({ data: listTasks() });
  } catch (err) {
    next(err);
  }
}

// POST /api/tasks
export function addTask(req, res, next) {
  try {
    const { title, description, priority } = req.body;

    // check for duplicate title
    if (isDuplicateTitle(title)) {
      const err = new Error(`Task with title "${title}" already exists`);
      err.status = 409;            // conflict
      err.code = "DuplicateTitle"; // custom code
      throw err;
    }

    const task = createTask({ title, description, priority });
    res.status(201).json({ data: task });
  } catch (err) {
    next(err);
  }
}

// PUT /api/tasks/:id
export function editTask(req, res, next) {
  try {
    const updates = req.body;

    // check duplicate title on update
    if (updates.title !== undefined && isDuplicateTitle(updates.title, req.id)) {
      const err = new Error(`Task with title "${updates.title}" already exists`);
      err.status = 409;
      err.code = "DuplicateTitle";
      throw err;
    }

    const task = updateTaskById(req.id, updates);
    if (!task) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }

    res.json({ data: task });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tasks/:id
export function removeTask(req, res, next) {
  try {
    const deleted = deleteTaskById(req.id);
    if (!deleted) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }
    res.json({ data: deleted });
  } catch (err) {
    next(err);
  }
}

// PATCH /api/tasks/:id/toggle
export function toggleTask(req, res, next) {
  try {
    const task = toggleTaskById(req.id);
    if (!task) {
      const err = new Error("Task not found");
      err.status = 404;
      throw err;
    }
    res.json({ data: task });
  } catch (err) {
    next(err);
  }
}
