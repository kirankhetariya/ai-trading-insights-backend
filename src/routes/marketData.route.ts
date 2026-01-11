import express from "express";
import multer from "multer";
import { marketDataController } from "@controllers/marketData.controller";
import { validate } from "@middleware/validate";
import {
  uploadMarketDataSchema,
  getMarketDataSchema,
} from "@validations/marketData.validation";
import { authenticate } from "@middleware/auth.middleware";
import { requireAuth } from "@middleware/requireAuth.middleware";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.use(authenticate, requireAuth);

/**
 * @swagger
 * tags:
 *   name: MarketData
 *   description: Market data ingestion and retrieval
 */

/**
 * @swagger
 * /market-data/upload:
 *   post:
 *     summary: Upload market data (JSON)
 *     tags: [MarketData]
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
 *               - timeframe
 *               - data
 *             properties:
 *               symbol:
 *                 type: string
 *               timeframe:
 *                 type: string
 *                 enum: [1m, 5m, 15m, 1h, 4h, 1d]
 *               data:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *                     open:
 *                       type: number
 *                     high:
 *                       type: number
 *                     low:
 *                       type: number
 *                     close:
 *                       type: number
 *                     volume:
 *                       type: number
 *     responses:
 *       201:
 *         description: Market data uploaded successfully
 */

router.post(
  "/upload",
  validate(uploadMarketDataSchema),
  marketDataController.uploadMarketDataJson,
);
/**
 * @swagger
 * /market-data/upload/csv:
 *   post:
 *     summary: Upload market data (CSV)
 *     tags: [MarketData]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               symbol:
 *                 type: string
 *               timeframe:
 *                 type: string
 *                 enum: [1m, 5m, 15m, 1h, 4h, 1d]
 *     responses:
 *       201:
 *         description: CSV processed successfully
 *       400:
 *         description: Invalid file or missing parameters
 */
router.post(
  "/upload/csv",
  upload.single("file"),
  marketDataController.uploadMarketDataCsv,
);

/**
 * @swagger
 * /market-data:
 *   get:
 *     summary: Retrieve market data
 *     tags: [MarketData]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: symbol
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: timeframe
 *         required: true
 *         schema:
 *           type: string
 *           enum: [1m, 5m, 15m, 1h, 4h, 1d]
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 100
 *     responses:
 *       200:
 *         description: Market data retrieved successfully
 */
router.get(
  "/",
  validate(getMarketDataSchema),
  marketDataController.getMarketData,
);

export default router;
