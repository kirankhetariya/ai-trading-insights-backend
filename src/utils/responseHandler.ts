import { Response } from "express";

interface ResponseData<T> {
  statusCode: number;
  message: string;
  data?: T | null;
  meta?: any;
}

export const sendResponse = <T>(
  res: Response,
  { statusCode, message, data = null, meta }: ResponseData<T>,
): void => {
  const response: any = {
    status: "success",
    status_code: statusCode,
    message,
    data,
    request_id: (res.req as any).requestId,
  };

  if (meta) {
    response.meta = meta;
  }

  res.status(statusCode).json(response);
};
