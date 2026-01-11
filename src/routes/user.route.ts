import express from "express";
import { userController } from "@controllers/user.controller";
import { authenticate, authorize } from "@middleware/auth.middleware";
import { requireAuth } from "@middleware/requireAuth.middleware";
import { validate } from "@middleware/validate";
import { updateUserSchema } from "@validations/user.validation";
import { UserRole } from "@app-types/user.types";

const router = express.Router();

router.use(authenticate, requireAuth);

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and retrieval
 */

/**
 * @swagger
 * /users/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /users/profile:
 *   patch:
 *     summary: Update user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: User profile updated successfully
 *       401:
 *         description: Unauthorized
 *       409:
 *         description: Email already in use
 */
router.get("/profile", userController.getUserProfile);
router.patch(
  "/profile",
  validate(updateUserSchema),
  userController.updateUserProfile,
);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: List all users (Admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users retrieved successfully
 *       403:
 *         description: Forbidden - Admin access required
 */
router.get("/", authorize(UserRole.ADMIN), userController.listUsers);

export default router;
