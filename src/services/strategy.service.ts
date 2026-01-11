import { Strategy } from "@models/strategy.model";
import { IStrategy } from "@app-types/strategy.types";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";
import { auditService } from "@services/audit.service";
import { AuditContext } from "@app-types/audit.types";

const createStrategy = async (
  userId: string,
  strategyBody: Partial<IStrategy>,
  context: AuditContext,
): Promise<IStrategy> => {
  const strategy = await Strategy.create({
    ...strategyBody,
    user: userId,
  });

  auditService.logAuditEvent({
    ...context,
    userId,
    action: "STRATEGY_CREATED",
    entityType: "Strategy",
    entityId: strategy._id.toString(),
    metadata: { name: strategy.name },
  });

  return strategy;
};

const getStrategies = async (userId: string): Promise<IStrategy[]> => {
  return Strategy.find({ user: userId }).sort({ createdAt: -1 });
};

const getStrategyById = async (
  userId: string,
  strategyId: string,
): Promise<IStrategy> => {
  const strategy = await Strategy.findOne({ _id: strategyId, user: userId });
  if (!strategy) {
    throw new ApiError(httpStatus.NOT_FOUND, MESSAGES.STRATEGY.NOT_FOUND);
  }
  return strategy;
};

const updateStrategy = async (
  userId: string,
  strategyId: string,
  updateBody: Partial<IStrategy>,
  context: AuditContext,
): Promise<IStrategy> => {
  const strategy = await getStrategyById(userId, strategyId);

  Object.assign(strategy, updateBody);
  await strategy.save();

  auditService.logAuditEvent({
    ...context,
    userId,
    action: "STRATEGY_UPDATED",
    entityType: "Strategy",
    entityId: strategy._id.toString(),
    metadata: { updates: Object.keys(updateBody) },
  });

  return strategy;
};

const deleteStrategy = async (
  userId: string,
  strategyId: string,
): Promise<void> => {
  const strategy = await getStrategyById(userId, strategyId);
  strategy.isDeleted = true;
  strategy.deletedAt = new Date();
  await strategy.save();
};

export const strategyService = {
  createStrategy,
  getStrategies,
  getStrategyById,
  updateStrategy,
  deleteStrategy,
};
