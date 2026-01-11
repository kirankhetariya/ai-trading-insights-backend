import { Request, Response, NextFunction } from "express";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  if (!req.user) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      MESSAGES.AUTH.NOT_AUTHENTICATED,
    );
  }
  next();
};
