// ESM syntax
import dotenv from "dotenv";

import express, { json, urlencoded } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

// Import routes
import lessonRoutes from "./routes/lessonRoutes.js";
import slideRoutes from "./routes/slideRoutes.js";

dotenv.config(); // load .env into process.env
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(json({ limit: "10mb" }));
app.use(urlencoded({ extended: true, limit: "10mb" }));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// API routes
app.use("/api/lessons", lessonRoutes);
app.use("/api/slides", slideRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Kids Learning API",
    version: "1.0.0",
    endpoints: {
      lessons: "/api/lessons",
      slides: "/api/slides",
      health: "/health",
    },
  });
});

// // Matches everything except the root:
app.all("/*splat", (req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.originalUrl} not found`,
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error("Error:", error);

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid JSON",
      message: "Request body contains invalid JSON",
    });
  }

  res.status(500).json({
    error: "Internal Server Error",
    message:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Something went wrong",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`API documentation: http://localhost:${PORT}/`);
});
