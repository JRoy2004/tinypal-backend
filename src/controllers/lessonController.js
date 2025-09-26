import prisma from "../config/database.js";
import { querySchema } from "../schemas/validationSchemas.js"; // now a Zod schema

// Get all lessons
const getAllLessons = async (req, res) => {
  try {
    // Use safeParse to validate query parameters
    const parseResult = querySchema.safeParse(req.query);

    if (!parseResult?.success) {
      const errorMessage =
        parseResult.error.errors[0]?.message || "Invalid query parameters";
      return res.status(400).json({
        error: "Invalid query parameters",
        details: errorMessage,
      });
    }

    const { page, limit } = parseResult.data;
    const skip = (page - 1) * limit;

    const [lessons, total] = await Promise.all([
      prisma.lesson.findMany({
        skip,
        take: limit,
        include: {
          slides: {
            orderBy: { order: "asc" },
            include: {
              assets: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.lesson.count(),
    ]);

    res.json({
      data: lessons,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching lessons:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

//Get lessons by title
const getLessonByTitle = async (req, res) => {
  try {
    const { title } = req.params;

    const lesson = await prisma.lesson.findUnique({
      where: { title },
    });

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    res.json({ data: lesson });
  } catch (error) {
    console.error("Error fetching lesson:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export { getAllLessons, getLessonByTitle };
