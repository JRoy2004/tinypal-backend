import { z } from "zod";

export const querySchema = z
  .object({
    // Coerce from query strings, enforce int >= 1, and fall back to defaults on bad/missing inputs
    page: z.coerce.number().int().min(1).catch(1),
    limit: z.coerce.number().int().min(1).max(100).catch(10),

    // Optional type filter
    type: z.enum(["didyouknow", "flashcard"]).optional(),
  })
  .strict();
