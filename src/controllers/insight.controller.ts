import { Request, Response } from "express";
import { insightService } from "@services/insight.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const generateInsight = asyncHandler(async (req: Request, res: Response) => {
  const insight = await insightService.generateInsight(
    req.user!.id,
    req.body.strategyId,
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    message: MESSAGES.INSIGHT.GENERATE_SUCCESS,
    data: insight,
  });
});

const listInsights = asyncHandler(async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;

  const result = await insightService.getInsights(
    req.user!.id,
    req.query.strategyId as string,
    page,
    limit,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.INSIGHT.LIST_SUCCESS,
    data: result.data,
    meta: result.pagination,
  });
});

export const insightController = {
  generateInsight,
  listInsights,
};
