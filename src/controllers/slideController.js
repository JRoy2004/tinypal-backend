import prisma from "../config/database.js";
import { querySchema } from "../schemas/validationSchemas.js"; // Zod schema

// Get all slides (with optional filtering)
const getAllSlides = async (req, res) => {
  try {
    const parseResult = querySchema.safeParse(req.query);

    if (!parseResult.success) {
      const errorMessage =
        parseResult.error.errors[0]?.message || "Invalid query parameters";
      return res.status(400).json({
        error: "Invalid query parameters",
        details: errorMessage,
      });
    }

    const { page, limit, type } = parseResult.data;
    const skip = (page - 1) * limit;

    const where = type ? { type } : {};

    const [slides, total] = await Promise.all([
      prisma.slide.findMany({
        where,
        skip,
        take: limit,
        include: {
          lesson: {
            select: {
              id: true,
              title: true,
            },
          },
          assets: true,
        },
        orderBy: [{ lessonId: "asc" }, { order: "asc" }],
      }),
      prisma.slide.count({ where }),
    ]);

    res.json({
      data: slides,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching slides:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get slide by ID
const getSlideById = async (req, res) => {
  try {
    const { id } = req.params;

    const slide = await prisma.slide.findUnique({
      where: { id },
      include: {
        lesson: {
          select: {
            id: true,
            title: true,
          },
        },
        assets: true,
      },
    });

    if (!slide) {
      return res.status(404).json({ error: "Slide not found" });
    }

    res.json({ data: slide });
  } catch (error) {
    console.error("Error fetching slide:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get slides by lesson ID
const getSlidesByLessonId = async (req, res) => {
  try {
    const { lessonId } = req.params;

    const parseResult = querySchema.safeParse(req.query);
    if (!parseResult.success) {
      const errorMessage =
        parseResult.error.errors[0]?.message || "Invalid query parameters";
      return res.status(400).json({
        error: "Invalid query parameters",
        details: errorMessage,
      });
    }

    const { type } = parseResult.data;
    const where = { lessonId };
    if (type) where.type = type;

    const slides = await prisma.slide.findMany({
      where,
      include: {
        assets: true,
      },
      orderBy: { order: "asc" },
    });

    res.json({ data: slides });
  } catch (error) {
    console.error("Error fetching slides by lesson:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export { getAllSlides, getSlideById, getSlidesByLessonId };
