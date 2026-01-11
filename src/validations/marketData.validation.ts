import { z } from "zod";
import { Timeframe } from "@app-types/marketData.types";

export const uploadMarketDataSchema = z.object({
  body: z.object({
    symbol: z.string().min(1, "Symbol is required"),
    timeframe: z.nativeEnum(Timeframe),
    data: z
      .array(
        z.object({
          timestamp: z.string().datetime().or(z.number()),
          open: z.number(),
          high: z.number(),
          low: z.number(),
          close: z.number(),
          volume: z.number(),
        }),
      )
      .min(1, "Data array cannot be empty"),
  }),
});

export const getMarketDataSchema = z.object({
  query: z.object({
    symbol: z.string().min(1, "Symbol is required"),
    timeframe: z.nativeEnum(Timeframe),
    limit: z.string().regex(/^\d+$/).transform(Number).optional().default(100),
    page: z.string().regex(/^\d+$/).transform(Number).optional().default(1),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  }),
});
