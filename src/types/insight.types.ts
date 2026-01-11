import { Document, Types } from "mongoose";
import { SignalType } from "./signal.types";

export interface IInsight extends Document {
  user: Types.ObjectId;
  strategy: Types.ObjectId;
  symbol: string;
  timeframe: string;
  signal: SignalType;
  confidence: number; // 0-100
  reasoning: string;
  marketContext: any; // Snapshot of data used
  usedModel: string;
  createdAt: Date;
}
