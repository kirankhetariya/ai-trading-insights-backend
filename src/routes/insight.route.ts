import express from "express";
import { insightController } from "@controllers/insight.controller";
import { validate } from "@middleware/validate";
import { authenticate } from "@middleware/auth.middleware";
import { requireAuth } from "@middleware/requireAuth.middleware";
import { generateInsightSchema } from "@validations/insight.validation";

const router = express.Router();

router.use(authenticate, requireAuth);

/**
 * @swagger
 * tags:
 *   name: Insights
 *   description: AI-powered market insight generation
 */

/**
 * @swagger
 * /insights/generate:
 *   post:
 *     summary: Generate a new AI insight
 *     tags: [Insights]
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
 *         description: Insight generated successfully
 *       402:
 *         description: Daily limit reached
 */
router.post(
  "/generate",
  validate(generateInsightSchema),
  insightController.generateInsight,
);
/**
 * @swagger
 * /insights:
 *   get:
 *     summary: Retrieve generated insights
 *     tags: [Insights]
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
 *         description: List of insights retrieved successfully
 */
router.get("/", insightController.listInsights);

export default router;
