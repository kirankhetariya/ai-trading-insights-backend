import { Trade } from "@models/trade.model";
import {
  ITrade,
  TradeDirection,
  TradeStatus,
  OpenTradeDto,
} from "@app-types/trade.types";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const checkDailyTradeLimit = async (userId: string) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const count = await Trade.countDocuments({
    user: userId,
    openedAt: { $gte: startOfDay },
  });

  const DAILY_TRADE_LIMIT = 20;
  if (count >= DAILY_TRADE_LIMIT) {
    throw new ApiError(
      httpStatus.TOO_MANY_REQUESTS,
      MESSAGES.TRADE.DAILY_LIMIT,
    );
  }
};

const openTrade = async (
  userId: string,
  tradeData: OpenTradeDto,
): Promise<ITrade> => {
  await checkDailyTradeLimit(userId);

  const trade = await Trade.create({
    user: userId,
    ...tradeData,
  });

  return trade;
};

const closeTrade = async (
  userId: string,
  tradeId: string,
  exitPrice: number,
): Promise<ITrade> => {
  const trade = await Trade.findOne({ _id: tradeId, user: userId });

  if (!trade) {
    throw new ApiError(httpStatus.NOT_FOUND, MESSAGES.TRADE.NOT_FOUND);
  }

  if (trade.status === TradeStatus.CLOSED) {
    throw new ApiError(httpStatus.BAD_REQUEST, MESSAGES.TRADE.ALREADY_CLOSED);
  }

  let pnl = 0;
  if (trade.direction === TradeDirection.LONG) {
    pnl = (exitPrice - trade.entryPrice) * trade.quantity;
  } else {
    pnl = (trade.entryPrice - exitPrice) * trade.quantity;
  }

  trade.exitPrice = exitPrice;
  trade.pnl = Number(pnl.toFixed(2));
  trade.status = TradeStatus.CLOSED;
  trade.closedAt = new Date();

  await trade.save();
  return trade;
};

const getTrades = async (userId: string, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const [trades, total] = await Promise.all([
    Trade.find({ user: userId }).sort({ openedAt: -1 }).skip(skip).limit(limit),
    Trade.countDocuments({ user: userId }),
  ]);

  return {
    data: trades,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getStats = async (userId: string) => {
  const stats = await Trade.aggregate([
    { $match: { user: userId, status: TradeStatus.CLOSED } },
    {
      $group: {
        _id: null,
        totalTrades: { $sum: 1 },
        totalPnL: { $sum: "$pnl" },
        avgPnL: { $avg: "$pnl" },
        winRate: {
          $avg: { $cond: [{ $gt: ["$pnl", 0] }, 1, 0] },
        },
      },
    },
  ]);

  return stats[0] || { totalTrades: 0, totalPnL: 0, avgPnL: 0, winRate: 0 };
};

const deleteTrade = async (userId: string, tradeId: string): Promise<void> => {
  const trade = await Trade.findOne({ _id: tradeId, user: userId });

  if (!trade) {
    throw new ApiError(httpStatus.NOT_FOUND, MESSAGES.TRADE.NOT_FOUND);
  }

  trade.isDeleted = true;
  trade.deletedAt = new Date();
  await trade.save();
};

export const tradeService = {
  openTrade,
  closeTrade,
  getTrades,
  getStats,
  deleteTrade,
};
