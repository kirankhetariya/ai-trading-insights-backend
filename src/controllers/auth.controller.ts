import { Request, Response } from "express";
import { authService } from "@services/auth.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.registerUser(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    message: MESSAGES.AUTH.REGISTER_SUCCESS,
    data: result,
  });
});

const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const context = {
    requestId: req.requestId,
    ipAddress: req.ip,
    userAgent: req.get("User-Agent"),
  };

  const result = await authService.loginUser(req.body, context);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.AUTH.LOGIN_SUCCESS,
    data: result,
  });
});

export const authController = {
  registerUser,
  loginUser,
};
