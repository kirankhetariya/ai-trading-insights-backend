import { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";
import { logger } from "@utils/logger";
import { auditService } from "@services/audit.service";

export const requestId = (req: Request, res: Response, next: NextFunction) => {
  req.requestId = randomUUID();
  res.setHeader("X-Request-Id", req.requestId);
  next();
};

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const start = Date.now();
  const { method, originalUrl, requestId } = req;

  logger.info(`Incoming ${method} ${originalUrl}`, { requestId });

  res.on("finish", () => {
    const duration = Date.now() - start;
    const { statusCode } = res;

    logger.info(
      `Completed ${method} ${originalUrl} ${statusCode} - ${duration}ms`,
      { requestId },
    );

    const isError = statusCode >= 400;
    const errorMessage =
      res.locals.errorMessage || (isError ? "Request Failed" : undefined);

    auditService.logRequest({
      requestId: requestId as string,
      method,
      path: originalUrl,
      statusCode,
      duration,
      ip: req.ip,
      userAgent: req.get("User-Agent"),
      userId: req.user?.id,
      role: req.user?.role,
      isError,
      errorMessage,
    });
  });

  next();
};
