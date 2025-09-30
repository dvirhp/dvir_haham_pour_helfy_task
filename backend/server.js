// server.js
// main server file

import express from "express";
import cors from "cors";
import tasksRouter from "./routes/tasks.js";
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";

const app = express();
const PORT = 4000;

// middlewares
app.use(cors());            // allow requests from other origins
app.use(express.json());    // parse JSON body

// routes
app.use("/api/tasks", tasksRouter);

// handle unknown routes
app.use(notFound);

// error handler
app.use(errorHandler);

// start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
