import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";

export const validate =
  (schema: any) => (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessage = error.issues
          .map((issue) => issue.message)
          .join(", ");
        next(new ApiError(httpStatus.BAD_REQUEST, errorMessage));
      } else {
        next(error);
      }
    }
  };
