import { Document, Types } from "mongoose";

export interface IAuditLog extends Document {
  requestId: string;
  method: string;
  path: string;
  statusCode: number;
  duration: number; // ms
  userId?: Types.ObjectId;
  role?: string;
  ip?: string;
  userAgent?: string;
  action?: string; // specific business action
  entityType?: string;
  entityId?: Types.ObjectId;
  metadata?: Record<string, any>;
  isError: boolean;
  errorMessage?: string;
  createdAt: Date;
}

export interface AuditContext {
  requestId: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface LogRequestParams {
  requestId: string;
  method: string;
  path: string;
  statusCode: number;
  duration: number;
  ip?: string;
  userAgent?: string;
  userId?: string;
  role?: string;
  isError?: boolean;
  errorMessage?: string;
}

export interface LogAuditParams extends AuditContext {
  userId?: string;
  action: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, any>;
}
