// middleware/validate.js
// validation for creating and updating tasks

import { PRIORITIES } from "../data/constants.js";

export function validateCreate(req, res, next) {
  const { title, priority, description } = req.body;

  // title is required
  if (!title || title.trim() === "") {
    return res.status(400).json({
      error: "ValidationError",
      message: "Title is required",
    });
  }

  // title max length
  if (title.trim().length > 100) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Title too long (max 100 chars)",
    });
  }

  // priority must be one of: low, medium, high
  if (!PRIORITIES.includes(priority)) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Priority must be low, medium, or high",
    });
  }

  // description max length
  if (description && description.length > 1000) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Description too long (max 1000 chars)",
    });
  }

  next();
}

export function validateUpdate(req, res, next) {
  const { title, priority, description } = req.body;

  // if title exists, check rules
  if (title !== undefined) {
    if (title.trim() === "") {
      return res.status(400).json({
        error: "ValidationError",
        message: "Title cannot be empty",
      });
    }
    if (title.trim().length > 100) {
      return res.status(400).json({
        error: "ValidationError",
        message: "Title too long (max 100 chars)",
      });
    }
  }

  // if priority exists, must be valid
  if (priority !== undefined && !["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Priority must be low, medium, or high",
    });
  }

  // if description exists, check length
  if (description !== undefined && description.length > 1000) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Description too long (max 1000 chars)",
    });
  }

  next();
}
