import { Request, Response } from "express";
import { marketDataService } from "@services/marketData.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { Timeframe } from "@app-types/marketData.types";
import { ApiError } from "@utils/ApiError";
import { MESSAGES } from "@constants/messages";
import { parseMarketDataCsv } from "@utils/csv.utils";
import { safeUnlink } from "@utils/file.utils";

const uploadMarketDataJson = asyncHandler(
  async (req: Request, res: Response) => {
    const { symbol, timeframe, data } = req.body;

    const count = await marketDataService.saveMarketData(
      symbol,
      timeframe,
      data,
    );

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      message: MESSAGES.MARKET.UPLOAD_SUCCESS,
      data: { count, symbol, timeframe },
    });
  },
);

const uploadMarketDataCsv = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, MESSAGES.MARKET.NO_FILE);
    }

    const { symbol, timeframe } = req.body;

    if (!symbol || !timeframe) {
      safeUnlink(req.file.path);
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        MESSAGES.MARKET.MISSING_PARAMS,
      );
    }

    try {
      const validData = await parseMarketDataCsv(req.file.path);

      const count = await marketDataService.saveMarketData(
        symbol,
        timeframe as Timeframe,
        validData,
      );

      safeUnlink(req.file.path);

      sendResponse(res, {
        statusCode: httpStatus.CREATED,
        message: MESSAGES.MARKET.UPLOAD_SUCCESS,
        data: { count, symbol, timeframe },
      });
    } catch (_error) {
      if (req.file) safeUnlink(req.file.path);
      throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        MESSAGES.MARKET.CSV_ERROR,
      );
    }
  },
);

const getMarketData = asyncHandler(async (req: Request, res: Response) => {
  const result = await marketDataService.getMarketData(req.query as any);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.MARKET.RETRIEVE_SUCCESS,
    data: result.data,
    meta: result.meta,
  });
});

export const marketDataController = {
  uploadMarketDataJson,
  uploadMarketDataCsv,
  getMarketData,
};
