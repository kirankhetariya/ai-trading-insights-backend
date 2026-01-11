import { Document, Types } from "mongoose";

export enum TradeDirection {
  LONG = "LONG",
  SHORT = "SHORT",
}

export enum TradeStatus {
  OPEN = "OPEN",
  CLOSED = "CLOSED",
}

export interface ITrade extends Document {
  user: Types.ObjectId;
  symbol: string;
  direction: TradeDirection;
  entryPrice: number;
  quantity: number;
  stopLoss: number;
  takeProfit: number;
  exitPrice?: number;
  pnl?: number;
  status: TradeStatus;
  isDeleted: boolean;
  deletedAt?: Date;
  openedAt: Date;
  closedAt?: Date;
}

export interface OpenTradeDto {
  symbol: string;
  direction: TradeDirection;
  entryPrice: number;
  quantity: number;
  stopLoss: number;
  takeProfit: number;
}
