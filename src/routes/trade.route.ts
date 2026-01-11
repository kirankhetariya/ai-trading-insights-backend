import express from "express";
import { tradeController } from "@controllers/trade.controller";
import { validate } from "@middleware/validate";
import { authenticate } from "@middleware/auth.middleware";
import { requireAuth } from "@middleware/requireAuth.middleware";
import {
  openTradeSchema,
  closeTradeSchema,
} from "@validations/trade.validation";

const router = express.Router();

router.use(authenticate, requireAuth);

/**
 * @swagger
 * tags:
 *   name: Trades
 *   description: Paper trading management
 */

/**
 * @swagger
 * /trades/open:
 *   post:
 *     summary: Open a new paper trade
 *     tags: [Trades]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - symbol
 *               - direction
 *               - entryPrice
 *               - quantity
 *             properties:
 *               symbol:
 *                 type: string
 *               direction:
 *                 type: string
 *                 enum: [LONG, SHORT]
 *               entryPrice:
 *                 type: number
 *               quantity:
 *                 type: number
 *               stopLoss:
 *                 type: number
 *               takeProfit:
 *                 type: number
 *     responses:
 *       201:
 *         description: Trade opened successfully
 */
router.post("/open", validate(openTradeSchema), tradeController.openTrade);
/**
 * @swagger
 * /trades/{id}/close:
 *   post:
 *     summary: Close an active trade
 *     tags: [Trades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - exitPrice
 *             properties:
 *               exitPrice:
 *                 type: number
 *     responses:
 *       200:
 *         description: Trade closed successfully
 */
router.post(
  "/:id/close",
  validate(closeTradeSchema),
  tradeController.closeTrade,
);
/**
 * @swagger
 * /trades:
 *   get:
 *     summary: List all paper trades
 *     tags: [Trades]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: List of trades retrieved successfully
 */
router.get("/", tradeController.listTrades);
/**
 * @swagger
 * /trades/stats:
 *   get:
 *     summary: Get trading performance statistics
 *     tags: [Trades]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Trade statistics retrieved successfully
 */
router.get("/stats", tradeController.getTradeStats);

export default router;
