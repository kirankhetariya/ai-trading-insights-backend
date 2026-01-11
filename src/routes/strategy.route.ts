import express from "express";
import { strategyController } from "@controllers/strategy.controller";
import { validate } from "@middleware/validate";
import { authenticate } from "@middleware/auth.middleware";
import { requireAuth } from "@middleware/requireAuth.middleware";
import {
  createStrategySchema,
  updateStrategySchema,
} from "@validations/strategy.validation";

const router = express.Router();

router.use(authenticate, requireAuth);

/**
 * @swagger
 * tags:
 *   name: Strategies
 *   description: Trading strategy management
 */

/**
 * @swagger
 * /strategies:
 *   post:
 *     summary: Create a new strategy
 *     tags: [Strategies]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - symbol
 *               - timeframe
 *               - indicators
 *               - entryRules
 *               - exitRules
 *             properties:
 *               name:
 *                 type: string
 *               symbol:
 *                 type: string
 *               timeframe:
 *                 type: string
 *               indicators:
 *                 type: array
 *                 items:
 *                   type: object
 *               entryRules:
 *                 type: string
 *               exitRules:
 *                 type: string
 *     responses:
 *       201:
 *         description: Strategy created successfully
 */
router.post(
  "/",
  validate(createStrategySchema),
  strategyController.createStrategy,
);
/**
 * @swagger
 * /strategies:
 *   get:
 *     summary: List all strategies
 *     tags: [Strategies]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of strategies retrieved successfully
 */
router.get("/", strategyController.listStrategies);
/**
 * @swagger
 * /strategies/{id}:
 *   get:
 *     summary: Get a specific strategy
 *     tags: [Strategies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Strategy details retrieved successfully
 *       404:
 *         description: Strategy not found
 */
router.get("/:id", strategyController.getStrategy);
/**
 * @swagger
 * /strategies/{id}:
 *   patch:
 *     summary: Update a strategy
 *     tags: [Strategies]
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
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Strategy updated successfully
 */
router.patch(
  "/:id",
  validate(updateStrategySchema),
  strategyController.updateStrategy,
);
/**
 * @swagger
 * /strategies/{id}:
 *   delete:
 *     summary: Delete a strategy (Soft delete)
 *     tags: [Strategies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Strategy deleted successfully
 */
router.delete("/:id", strategyController.deleteStrategy);

export default router;
