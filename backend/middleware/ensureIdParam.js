// middleware/ensureIdParam.js
// check that :id is a valid number > 0

export default function ensureIdParam(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "ValidationError",
      message: "Invalid ID parameter",
    });
  }

  // save id on req for later use
  req.id = id;
  next();
}
