import mongoose, { Schema } from "mongoose";
import { IInsight } from "@app-types/insight.types";
import { SignalType } from "@app-types/signal.types";

const insightSchema = new Schema<IInsight>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    strategy: {
      type: Schema.Types.ObjectId,
      ref: "Strategy",
      required: true,
    },
    symbol: {
      type: String,
      required: true,
    },
    timeframe: {
      type: String,
      required: true,
    },
    signal: {
      type: String,
      enum: Object.values(SignalType),
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    reasoning: {
      type: String,
      required: true,
    },
    marketContext: {
      type: Schema.Types.Mixed,
      required: true,
    },
    usedModel: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

insightSchema.index({ user: 1, createdAt: -1 });

export const Insight = mongoose.model<IInsight>("Insight", insightSchema);
