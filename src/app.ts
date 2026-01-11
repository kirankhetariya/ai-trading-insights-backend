import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import { globalErrorHandler } from "@middleware/error.middleware";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { requestId, requestLogger } from "@middleware/requestLogger";
import { limiter } from "@middleware/rateLimiter";
import { swaggerOptions } from "@config/swagger";
import routes from "@routes/index";

const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestId);
app.use(requestLogger);

// Health Check
app.get("/health", (_req: Request, res: Response) => {
  res.status(httpStatus.OK).json({
    status: "success",
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

// Swagger Documentation
const specs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// Global Rate Limiting
app.use(limiter);

// Routes
app.use("/api/v1", routes);

// 404 Handler
app.use((_req: Request, _res: Response, next: NextFunction) => {
  next(new ApiError(httpStatus.NOT_FOUND, "Route not found"));
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
