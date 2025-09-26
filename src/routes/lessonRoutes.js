import { Router } from "express";
const router = Router();
import {
  getAllLessons,
  getLessonByTitle,
} from "../controllers/lessonController.js";

// GET /api/lessons - Get all lessons with pagination
router.get("/", getAllLessons);

// GET /api/lessons/:title - Get lessons by title
router.get("/:title", getLessonByTitle);

export default router;
