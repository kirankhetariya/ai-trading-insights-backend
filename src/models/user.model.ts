import mongoose, { Schema } from "mongoose";
import { IUser, UserRole } from "@app-types/user.types";

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.TRADER,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre(/^find/, function (this: any) {
  if (!("isDeleted" in this.getQuery())) {
    this.where({ isDeleted: false });
  }
});

export const User = mongoose.model<IUser>("User", userSchema);
