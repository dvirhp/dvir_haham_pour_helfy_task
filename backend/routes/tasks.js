// routes/tasks.js
// task API endpoints

import express from "express";
import {
  getAllTasks,
  addTask,
  editTask,
  removeTask,
  toggleTask,
} from "../controllers/tasks.controller.js";
import { validateCreate, validateUpdate } from "../middleware/validate.js";
import ensureIdParam from "../middleware/ensureIdParam.js";

const router = express.Router();

// get all tasks
router.get("/", getAllTasks);

// create task
router.post("/", validateCreate, addTask);

// update task
router.put("/:id", ensureIdParam, validateUpdate, editTask);

// delete task
router.delete("/:id", ensureIdParam, removeTask);

// toggle task status
router.patch("/:id/toggle", ensureIdParam, toggleTask);

export default router;
