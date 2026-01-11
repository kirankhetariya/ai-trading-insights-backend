import { Request, Response } from "express";
import { signalService } from "@services/signal.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const generateSignal = asyncHandler(async (req: Request, res: Response) => {
  const context = {
    requestId: req.requestId,
    ipAddress: req.ip,
    userAgent: req.get("User-Agent"),
  };

  const signal = await signalService.generateSignal(
    req.user!.id,
    req.body.strategyId,
    context,
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    message: MESSAGES.SIGNAL.GENERATE_SUCCESS,
    data: signal,
  });
});

const listSignals = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;

  const result = await signalService.getSignals(
    req.user!.id,
    req.query.strategyId as string,
    page,
    limit,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.SIGNAL.LIST_SUCCESS,
    data: result.data,
    meta: result.pagination,
  });
});

export const signalController = {
  generateSignal,
  listSignals,
};
