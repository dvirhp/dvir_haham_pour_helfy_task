// middleware/errorHandler.js
// simple error handler for all routes

export default function errorHandler(err, req, res, next) {
  console.error("Error:", err); // log to server console

  const status = err.status || 500;

  // basic mapping of status -> code
  const statusToCode = {
    400: "BadRequest",
    401: "Unauthorized",
    403: "Forbidden",
    404: "NotFound",
    409: "Conflict",
    500: "InternalServerError",
  };

  const errorCode = err.code || statusToCode[status] || "Error";

  res.status(status).json({
    error: errorCode,
    message: err.message || "Something went wrong",
  });
}
