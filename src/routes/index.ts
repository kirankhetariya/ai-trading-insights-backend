import express from "express";
import authRoutes from "@routes/auth.route";
import userRoutes from "@routes/user.route";
import marketDataRoutes from "@routes/marketData.route";
import strategyRoutes from "@routes/strategy.route";
import insightRoutes from "@routes/insight.route";
import signalRoutes from "@routes/signal.route";
import tradeRoutes from "@routes/trade.route";
import { strictLimiter } from "@middleware/rateLimiter";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/market-data", marketDataRoutes);
router.use("/strategies", strategyRoutes);
router.use("/insights", strictLimiter, insightRoutes);
router.use("/signals", strictLimiter, signalRoutes);
router.use("/trades", tradeRoutes);

export default router;
