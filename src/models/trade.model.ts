import mongoose, { Schema } from "mongoose";
import { ITrade, TradeDirection, TradeStatus } from "@app-types/trade.types";

const tradeSchema = new Schema<ITrade>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    symbol: {
      type: String,
      required: true,
      uppercase: true,
    },
    direction: {
      type: String,
      enum: Object.values(TradeDirection),
      required: true,
    },
    entryPrice: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    stopLoss: {
      type: Number,
      required: true,
    },
    takeProfit: {
      type: Number,
      required: true,
    },
    exitPrice: {
      type: Number,
    },
    pnl: {
      type: Number,
    },
    status: {
      type: String,
      enum: Object.values(TradeStatus),
      default: TradeStatus.OPEN,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
    },
    openedAt: {
      type: Date,
      default: Date.now,
    },
    closedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

tradeSchema.index({ user: 1, status: 1 });
tradeSchema.index({ user: 1, openedAt: -1 });

// Soft delete middleware
tradeSchema.pre(/^find/, function (this: any) {
  if (!("isDeleted" in this.getQuery())) {
    this.where({ isDeleted: false });
  }
});

export const Trade = mongoose.model<ITrade>("Trade", tradeSchema);
