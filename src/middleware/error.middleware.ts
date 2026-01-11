import { Request, Response, NextFunction } from "express";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { config } from "@config/index";
import { logger } from "@utils/logger";

export const globalErrorHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
  let message = "Internal Server Error";

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof Error) {
    // Mongoose Bad ObjectId
    if (err.name === "CastError") {
      statusCode = httpStatus.BAD_REQUEST;
      message = "Invalid Resource ID";
    }
    // Mongoose Validation Error
    else if (err.name === "ValidationError") {
      statusCode = httpStatus.BAD_REQUEST;
      message = Object.values((err as any).errors)
        .map((val: any) => val.message)
        .join(", ");
    }
    // Mongoose Duplicate Key
    else if ((err as any).code === 11000) {
      statusCode = httpStatus.CONFLICT;
      message = "Duplicate field value entered";
    } else {
      message = err.message;
    }
  }

  const response = {
    status: "error",
    status_code: statusCode,
    message:
      config.env === "production" &&
      statusCode === httpStatus.INTERNAL_SERVER_ERROR
        ? "Internal Server Error"
        : message,
    request_id: req.requestId,
    ...(config.env === "development" && { stack: err.stack }),
  };

  if (config.env === "development") {
    logger.error(err.message, { stack: err.stack, requestId: req.requestId });
  } else {
    logger.error(err.message, {
      requestId: req.requestId,
      ...(err instanceof ApiError ? {} : { stack: err.stack }),
    });
  }

  res.locals.errorMessage = message;

  res.status(statusCode).json(response);
};
