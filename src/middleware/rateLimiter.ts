import rateLimit from "express-rate-limit";
import { config } from "@config/index";

export const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: "error",
    status_code: 429,
    message: "Too many requests, please try again later.",
  },
});

export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: "error",
    status_code: 429,
    message: "Too many AI requests, please try again later.",
  },
});
