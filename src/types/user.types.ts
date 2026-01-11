import { Document } from "mongoose";

export enum UserRole {
  ADMIN = "ADMIN",
  TRADER = "TRADER",
}

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  isDeleted: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
