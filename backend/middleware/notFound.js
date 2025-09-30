// middleware/notFound.js
// fallback for routes that don't exist

export default function notFound(req, res, next) {
  res.status(404).json({
    error: "NotFound",
    message: "Route not found",
  });
}
