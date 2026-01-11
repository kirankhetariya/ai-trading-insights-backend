import mongoose, { Schema } from "mongoose";
import { IStrategy } from "@app-types/strategy.types";

const strategySchema = new Schema<IStrategy>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    symbol: {
      type: String,
      required: true,
      uppercase: true,
    },
    timeframe: {
      type: String,
      required: true,
    },
    indicators: [
      {
        name: { type: String, required: true },
        params: { type: Schema.Types.Mixed, default: {} },
      },
    ],
    entryRules: {
      type: String,
      required: true,
    },
    exitRules: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

strategySchema.index({ user: 1, createdAt: -1 });
strategySchema.pre(/^find/, function (this: any) {
  if (!("isDeleted" in this.getQuery())) {
    this.where({ isDeleted: false });
  }
});

export const Strategy = mongoose.model<IStrategy>("Strategy", strategySchema);
