import { Document, Types } from "mongoose";

export enum SignalType {
  BUY = "BUY",
  SELL = "SELL",
  HOLD = "HOLD",
}

export interface ISignal extends Document {
  user: Types.ObjectId;
  strategy: Types.ObjectId;
  symbol: string;
  timeframe: string;
  type: SignalType; // BUY, SELL, HOLD
  price: number; // Price at signal generation
  confidence: number; // 0-100
  reasoning: string; // e.g., "RSI (25) < 30"
  marketContext: Record<string, any>; // Store indicator values: { RSI: 25, EMA: 100 }
  createdAt: Date;
}
