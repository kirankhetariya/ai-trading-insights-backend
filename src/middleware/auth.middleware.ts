import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { UserRole } from "@app-types/user.types";
import { JwtPayload } from "@app-types/auth.types";
import { MESSAGES } from "@constants/messages";
import { config } from "@config/index";
import { logger } from "@utils/logger";

export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(httpStatus.UNAUTHORIZED, MESSAGES.AUTH.UNAUTHORIZED);
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
      req.user = {
        id: decoded.sub,
        role: decoded.role,
      };
      next();
    } catch (error) {
      logger.error("JWT Verify Error:", error);
      throw new ApiError(httpStatus.UNAUTHORIZED, MESSAGES.AUTH.TOKEN_INVALID);
    }
  } catch (error) {
    next(error);
  }
};

export const authorize = (...roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(
        new ApiError(httpStatus.UNAUTHORIZED, MESSAGES.AUTH.NOT_AUTHENTICATED),
      );
    }

    if (!roles.includes(req.user.role)) {
      return next(new ApiError(httpStatus.FORBIDDEN, MESSAGES.AUTH.FORBIDDEN));
    }

    next();
  };
};
