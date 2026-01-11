import { Signal } from "@models/signal.model";
import { ISignal, SignalType } from "@app-types/signal.types";
import { strategyService } from "@services/strategy.service";
import { marketDataService } from "@services/marketData.service";
import { calculateEMA, calculateRSI, getLastValue } from "@utils/trading.utils";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { Timeframe } from "@app-types/marketData.types";
import { MESSAGES } from "@constants/messages";
import { auditService } from "@services/audit.service";
import { AuditContext } from "@app-types/audit.types";

const evaluateRule = (
  rule: string,
  context: Record<string, number>,
): boolean => {
  try {
    const tokens = rule.split(" ");
    if (tokens.length !== 3) return false;

    const left = context[tokens[0]] ?? parseFloat(tokens[0]);
    const operator = tokens[1];
    const right = context[tokens[2]] ?? parseFloat(tokens[2]);

    if (isNaN(left) || isNaN(right)) return false;

    switch (operator) {
      case ">":
        return left > right;
      case "<":
        return left < right;
      case ">=":
        return left >= right;
      case "<=":
        return left <= right;
      case "==":
        return left === right;
      default:
        return false;
    }
  } catch (_e) {
    return false;
  }
};

const generateSignal = async (
  userId: string,
  strategyId: string,
  context: AuditContext,
): Promise<ISignal> => {
  const strategy = await strategyService.getStrategyById(userId, strategyId);
  if (!strategy.isActive)
    throw new ApiError(httpStatus.BAD_REQUEST, MESSAGES.STRATEGY.NOT_ACTIVE);

  const { data: marketData } = await marketDataService.getMarketData({
    symbol: strategy.symbol,
    timeframe: strategy.timeframe as Timeframe,
    limit: 200,
    page: 1,
  });

  if (!marketData || marketData.length < 50) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      MESSAGES.SIGNAL.INSUFFICIENT_DATA,
    );
  }

  const sortedData = [...marketData].sort(
    (a: any, b: any) =>
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );
  const closePrices = sortedData.map((d: any) => d.close);
  const latestPrice = closePrices[closePrices.length - 1];

  const contextMap: Record<string, number> = {
    PRICE: latestPrice,
  };

  const indicatorValues: Record<string, number> = {};

  for (const ind of strategy.indicators) {
    if (ind.name.toUpperCase() === "RSI") {
      const rsiSeries = calculateRSI(closePrices, ind.params.period || 14);
      const val = getLastValue(rsiSeries);
      if (val !== null) {
        contextMap["RSI"] = val;
        indicatorValues["RSI"] = val;
      }
    } else if (ind.name.toUpperCase() === "EMA") {
      const emaSeries = calculateEMA(closePrices, ind.params.period || 20);
      const val = getLastValue(emaSeries);
      if (val !== null) {
        contextMap["EMA"] = val;
        indicatorValues["EMA"] = val;
      }
    }
  }

  let signalType = SignalType.HOLD;
  let reasoning = "No rules matched";
  let confidence = 0;

  if (evaluateRule(strategy.entryRules, contextMap)) {
    signalType = SignalType.BUY;
    reasoning = `Matched Entry Rule: ${strategy.entryRules}`;
    confidence = 80;
  } else if (evaluateRule(strategy.exitRules, contextMap)) {
    signalType = SignalType.SELL;
    reasoning = `Matched Exit Rule: ${strategy.exitRules}`;
    confidence = 80;
  }

  const signal = await Signal.create({
    user: userId,
    strategy: strategyId,
    symbol: strategy.symbol,
    timeframe: strategy.timeframe,
    type: signalType,
    price: latestPrice,
    confidence,
    reasoning,
    marketContext: indicatorValues,
  });

  auditService.logAuditEvent({
    ...context,
    userId,
    action: "SIGNAL_GENERATED",
    entityType: "Signal",
    entityId: signal.id,
    metadata: {
      strategyId,
      type: signalType,
      symbol: strategy.symbol,
    },
  });

  return signal;
};

const getSignals = async (
  userId: string,
  strategyId?: string,
  page = 1,
  limit = 20,
) => {
  const query: any = { user: userId };
  if (strategyId) query.strategy = strategyId;

  const skip = (page - 1) * limit;

  const [signals, total] = await Promise.all([
    Signal.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Signal.countDocuments(query),
  ]);

  return {
    data: signals,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const signalService = {
  generateSignal,
  getSignals,
};
