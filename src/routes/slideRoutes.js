import { Router } from "express";
const router = Router();
import {
  getAllSlides,
  getSlideById,
  getSlidesByLessonId,
} from "../controllers/slideController.js";
// GET /api/slides - Get all slides with optional filtering and pagination
router.get("/", getAllSlides);

// GET /api/slides/lessons/:lessonId - Get slides by lesson ID
router.get("/lesson/:lessonId", getSlidesByLessonId);

// GET /api/slides/:id - Get slide by ID
router.get("/:id", getSlideById);

export default router;
