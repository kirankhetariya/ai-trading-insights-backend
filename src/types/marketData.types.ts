import { Document } from "mongoose";

export enum Timeframe {
  M1 = "1m",
  M5 = "5m",
  M15 = "15m",
  H1 = "1h",
  H4 = "4h",
  D1 = "1d",
  W1 = "1w",
}

export interface IMarketData extends Document {
  symbol: string;
  timeframe: Timeframe;
  timestamp: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
