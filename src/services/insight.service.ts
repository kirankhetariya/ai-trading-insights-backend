import OpenAI from "openai";
import { Insight } from "@models/insight.model";
import { IInsight } from "@app-types/insight.types";
import { strategyService } from "@services/strategy.service";
import { marketDataService } from "@services/marketData.service";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { Timeframe } from "@app-types/marketData.types";
import { MESSAGES } from "@constants/messages";
import { config } from "@config/index";
import { generatePrompt } from "@utils/ai.utils";
import { logger } from "@utils/logger";

const openai = new OpenAI({ apiKey: config.openai.apiKey });

const validateCostControl = async (userId: string) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const count = await Insight.countDocuments({
    user: userId,
    createdAt: { $gte: startOfDay },
  });

  if (count >= config.insights.dailyLimit) {
    throw new ApiError(
      httpStatus.TOO_MANY_REQUESTS,
      MESSAGES.INSIGHT.DAILY_LIMIT,
    );
  }
};

const generateInsight = async (
  userId: string,
  strategyId: string,
): Promise<IInsight> => {
  await validateCostControl(userId);

  const strategy = await strategyService.getStrategyById(userId, strategyId);
  if (!strategy.isActive) {
    throw new ApiError(httpStatus.BAD_REQUEST, MESSAGES.STRATEGY.NOT_ACTIVE);
  }

  const { data: marketData } = await marketDataService.getMarketData({
    symbol: strategy.symbol,
    timeframe: strategy.timeframe as Timeframe,
    limit: 50,
    page: 1,
  });

  if (!marketData || marketData.length < 10) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      MESSAGES.INSIGHT.INSUFFICIENT_DATA,
    );
  }

  try {
    const completion = await openai.chat.completions.create({
      model: config.openai.model,
      messages: [
        {
          role: "system",
          content:
            "You are a disciplined algorithmic trading engine. Output JSON only.",
        },
        { role: "user", content: generatePrompt(strategy, marketData) },
      ],
      response_format: { type: "json_object" },
      temperature: 0.1,
    });

    const responseContent = completion.choices[0].message.content;
    if (!responseContent) {
      throw new ApiError(
        httpStatus.BAD_GATEWAY,
        MESSAGES.INSIGHT.EMPTY_RESPONSE,
      );
    }

    const cleanedContent = responseContent
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/, "")
      .replace(/```$/, "")
      .trim();

    let aiResult;
    try {
      aiResult = JSON.parse(cleanedContent);
    } catch (parseError) {
      logger.error("AI JSON Parse Error", {
        content: responseContent,
        error: parseError,
      });
      throw new ApiError(httpStatus.BAD_GATEWAY, MESSAGES.INSIGHT.PARSE_ERROR);
    }

    if (!["BUY", "SELL", "HOLD"].includes(aiResult.signal)) {
      aiResult.signal = "HOLD";
    }

    const insight = await Insight.create({
      user: userId,
      strategy: strategyId,
      symbol: strategy.symbol,
      timeframe: strategy.timeframe,
      signal: aiResult.signal,
      confidence: Math.min(Math.max(aiResult.confidence, 0), 100),
      reasoning: aiResult.reasoning,
      marketContext: {
        lastClose: marketData[0].close,
        dataPoints: marketData.length,
      },
      usedModel: completion.model,
    });

    return insight;
  } catch (error) {
    logger.error("AI Insight Error:", error);
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      MESSAGES.INSIGHT.GENERATE_FAIL,
    );
  }
};

const getInsights = async (
  userId: string,
  strategyId?: string,
  page = 1,
  limit = 20,
) => {
  const query: any = { user: userId };
  if (strategyId) query.strategy = strategyId;

  const skip = (page - 1) * limit;

  const [insights, total] = await Promise.all([
    Insight.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Insight.countDocuments(query),
  ]);

  return {
    data: insights,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const insightService = {
  generateInsight,
  getInsights,
};
