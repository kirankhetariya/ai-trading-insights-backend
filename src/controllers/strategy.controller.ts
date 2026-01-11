import { Request, Response } from "express";
import { strategyService } from "@services/strategy.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const createStrategy = asyncHandler(async (req: Request, res: Response) => {
  const context = {
    requestId: req.requestId,
    ipAddress: req.ip,
    userAgent: req.get("User-Agent"),
  };

  const strategy = await strategyService.createStrategy(
    req.user!.id,
    req.body,
    context,
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    message: MESSAGES.STRATEGY.CREATE_SUCCESS,
    data: strategy,
  });
});

const listStrategies = asyncHandler(async (req: Request, res: Response) => {
  const strategies = await strategyService.getStrategies(req.user!.id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.STRATEGY.LIST_SUCCESS,
    data: strategies,
  });
});

const getStrategy = asyncHandler(async (req: Request, res: Response) => {
  const strategy = await strategyService.getStrategyById(
    req.user!.id,
    req.params.id,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.STRATEGY.GET_SUCCESS,
    data: strategy,
  });
});

const updateStrategy = asyncHandler(async (req: Request, res: Response) => {
  const context = {
    requestId: req.requestId,
    ipAddress: req.ip,
    userAgent: req.get("User-Agent"),
  };

  const strategy = await strategyService.updateStrategy(
    req.user!.id,
    req.params.id,
    req.body,
    context,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.STRATEGY.UPDATE_SUCCESS,
    data: strategy,
  });
});

const deleteStrategy = asyncHandler(async (req: Request, res: Response) => {
  await strategyService.deleteStrategy(req.user!.id, req.params.id);

  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    message: MESSAGES.STRATEGY.DELETE_SUCCESS,
  });
});

export const strategyController = {
  createStrategy,
  listStrategies,
  getStrategy,
  updateStrategy,
  deleteStrategy,
};
