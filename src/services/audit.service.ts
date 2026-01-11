import { AuditLog } from "@models/auditLog.model";
import { LogRequestParams, LogAuditParams } from "@app-types/audit.types";
import { logger } from "@utils/logger";

const logRequest = (params: LogRequestParams): void => {
  AuditLog.create({
    ...params,
    isError: params.isError || false,
  }).catch((err) => {
    logger.error("Audit log failed", err);
  });
};

const logAuditEvent = (params: LogAuditParams): void => {
  AuditLog.create({
    requestId: params.requestId,
    action: params.action,
    entityType: params.entityType,
    entityId: params.entityId,
    metadata: params.metadata,
    ip: params.ipAddress,
    userAgent: params.userAgent,
    userId: params.userId,
    isError: false,
    method: "EVENT",
    path: "INTERNAL",
    statusCode: 200,
    duration: 0,
  }).catch((error) => {
    logger.error("SERVER_ERROR: Audit logging failed", error);
  });
};

export const auditService = {
  logAuditEvent,
  logRequest,
};
