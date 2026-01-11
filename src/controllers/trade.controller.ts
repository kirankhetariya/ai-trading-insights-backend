import { Request, Response } from "express";
import { tradeService } from "@services/trade.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const openTrade = asyncHandler(async (req: Request, res: Response) => {
  const trade = await tradeService.openTrade(req.user!.id, req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    message: MESSAGES.TRADE.OPEN_SUCCESS,
    data: trade,
  });
});

const closeTrade = asyncHandler(async (req: Request, res: Response) => {
  const trade = await tradeService.closeTrade(
    req.user!.id,
    req.params.id,
    req.body.exitPrice,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.TRADE.CLOSE_SUCCESS,
    data: trade,
  });
});

const listTrades = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;

  const result = await tradeService.getTrades(req.user!.id, page, limit);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.TRADE.LIST_SUCCESS,
    data: result.data,
    meta: result.pagination,
  });
});

const getTradeStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = await tradeService.getStats(req.user!.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.TRADE.STATS_SUCCESS,
    data: stats,
  });
});

const deleteTrade = asyncHandler(async (req: Request, res: Response) => {
  await tradeService.deleteTrade(req.user!.id, req.params.id);

  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    message: MESSAGES.TRADE.DELETE_SUCCESS,
  });
});

export const tradeController = {
  openTrade,
  closeTrade,
  listTrades,
  getTradeStats,
  deleteTrade,
};
