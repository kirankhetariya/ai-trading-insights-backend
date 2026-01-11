import mongoose, { Schema } from "mongoose";
import { SignalType, ISignal } from "@app-types/signal.types";

const signalSchema = new Schema<ISignal>(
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
    type: {
      type: String,
      enum: Object.values(SignalType),
      required: true,
    },
    price: {
      type: Number,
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
  },
  {
    timestamps: true,
  },
);

signalSchema.index({ user: 1, createdAt: -1 });
signalSchema.index({ strategy: 1, createdAt: -1 });

export const Signal = mongoose.model<ISignal>("Signal", signalSchema);
