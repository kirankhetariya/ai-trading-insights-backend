import mongoose, { Schema } from "mongoose";
import { IMarketData, Timeframe } from "@app-types/marketData.types";

const marketDataSchema = new Schema<IMarketData>(
  {
    symbol: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },
    timeframe: {
      type: String,
      enum: Object.values(Timeframe),
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
    },
    open: { type: Number, required: true },
    high: { type: Number, required: true },
    low: { type: Number, required: true },
    close: { type: Number, required: true },
    volume: { type: Number, required: true },
  },
  {
    timestamps: true,
  },
);

marketDataSchema.index(
  { symbol: 1, timeframe: 1, timestamp: -1 },
  { unique: true },
);

export const MarketData = mongoose.model<IMarketData>(
  "MarketData",
  marketDataSchema,
);
