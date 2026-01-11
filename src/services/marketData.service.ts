import { MarketData } from "@models/marketData.model";
import { Timeframe } from "@app-types/marketData.types";

interface OHLCData {
  timestamp: string | number | Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

const saveMarketData = async (
  symbol: string,
  timeframe: Timeframe,
  data: OHLCData[],
): Promise<number> => {
  if (!data || data.length === 0) return 0;

  const ops = data.map((item) => ({
    updateOne: {
      filter: {
        symbol: symbol.toUpperCase(),
        timeframe,
        timestamp: new Date(item.timestamp),
      },
      update: {
        $set: {
          open: item.open,
          high: item.high,
          low: item.low,
          close: item.close,
          volume: item.volume,
        },
      },
      upsert: true,
    },
  }));

  const result = await MarketData.bulkWrite(ops);
  return (result.upsertedCount || 0) + (result.modifiedCount || 0);
};

interface GetDataFilters {
  symbol: string;
  timeframe: Timeframe;
  startDate?: string;
  endDate?: string;
  limit?: number;
  page?: number;
}

const getMarketData = async ({
  symbol,
  timeframe,
  startDate,
  endDate,
  limit = 100,
  page = 1,
}: GetDataFilters) => {
  const query: any = {
    symbol: symbol.toUpperCase(),
    timeframe,
  };

  if (startDate || endDate) {
    query.timestamp = {};
    if (startDate) query.timestamp.$gte = new Date(startDate);
    if (endDate) query.timestamp.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    MarketData.find(query)
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    MarketData.countDocuments(query),
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const marketDataService = {
  saveMarketData,
  getMarketData,
};
