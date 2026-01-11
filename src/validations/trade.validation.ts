import { z } from "zod";
import { TradeDirection } from "@app-types/trade.types";

export const openTradeSchema = z.object({
  body: z
    .object({
      symbol: z.string().min(1, "Symbol is required"),
      direction: z.nativeEnum(TradeDirection),
      entryPrice: z.number().positive(),
      quantity: z.number().positive(),
      stopLoss: z.number().positive(),
      takeProfit: z.number().positive(),
    })
    .refine(
      (data) => {
        if (data.direction === TradeDirection.LONG) {
          return (
            data.stopLoss < data.entryPrice && data.takeProfit > data.entryPrice
          );
        } else {
          return (
            data.stopLoss > data.entryPrice && data.takeProfit < data.entryPrice
          );
        }
      },
      {
        message: "Invalid Stop Loss or Take Profit for the chosen direction",
        path: ["stopLoss"],
      },
    ),
});

export const closeTradeSchema = z.object({
  body: z.object({
    exitPrice: z.number().positive(),
  }),
});
