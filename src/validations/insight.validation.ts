import { z } from "zod";

export const generateInsightSchema = z.object({
  body: z.object({
    strategyId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid strategy ID"),
  }),
});
