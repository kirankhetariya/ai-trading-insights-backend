import express from "express";
import { signalController } from "@controllers/signal.controller";
import { validate } from "@middleware/validate";
import { authenticate } from "@middleware/auth.middleware";
import { requireAuth } from "@middleware/requireAuth.middleware";
import { generateSignalSchema } from "@validations/signal.validation";

const router = express.Router();

router.use(authenticate, requireAuth);

/**
 * @swagger
 * tags:
 *   name: Signals
 *   description: Technical indicator signal generation
 */

/**
 * @swagger
 * /signals/generate:
 *   post:
 *     summary: Generate a technical signal
 *     tags: [Signals]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - strategyId
 *             properties:
 *               strategyId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Signal generated successfully
 */
router.post(
  "/generate",
  validate(generateSignalSchema),
  signalController.generateSignal,
);
/**
 * @swagger
 * /signals:
 *   get:
 *     summary: Retrieve generated signals
 *     tags: [Signals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: strategyId
 *         required: false
 *         schema:
 *           type: string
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
 *         description: List of signals retrieved successfully
 */
router.get("/", signalController.listSignals);

export default router;
