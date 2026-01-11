import { z } from "zod";
import { Timeframe } from "@app-types/marketData.types";

const indicatorSchema = z.object({
  name: z.string().min(1),
  params: z.record(z.string(), z.any()),
});

export const createStrategySchema = z.object({
  body: z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    description: z.string().optional(),
    symbol: z.string().min(1, "Symbol is required"),
    timeframe: z.nativeEnum(Timeframe),
    indicators: z
      .array(indicatorSchema)
      .min(1, "At least one indicator is required"),
    entryRules: z.string().min(1, "Entry rules are required"),
    exitRules: z.string().min(1, "Exit rules are required"),
    isActive: z.boolean().optional(),
  }),
});

export const updateStrategySchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid strategy ID"),
  }),
  body: z.object({
    name: z.string().min(3).optional(),
    description: z.string().optional(),
    symbol: z.string().optional(),
    timeframe: z.nativeEnum(Timeframe).optional(),
    indicators: z.array(indicatorSchema).optional(),
    entryRules: z.string().optional(),
    exitRules: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});
