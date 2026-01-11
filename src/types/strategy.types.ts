import { Document, Types } from "mongoose";

export interface IIndicatorConfig {
  name: string; // e.g., 'RSI', 'EMA'
  params: Record<string, any>; // e.g., { period: 14 }
}

export interface IStrategy extends Document {
  user: Types.ObjectId;
  name: string;
  description?: string;
  symbol: string;
  timeframe: string;
  indicators: IIndicatorConfig[];
  entryRules: string;
  exitRules: string;
  isActive: boolean;
  isDeleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
