import jwt from "jsonwebtoken";
import { JwtPayload } from "@app-types/auth.types";
import { config } from "@config/index";
import { UserRole } from "@app-types/user.types";

export const generateAccessToken = (userId: string, role: UserRole): string => {
  const payload: JwtPayload = { sub: userId, role };

  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: `${config.jwt.accessExpirationMinutes}m`,
  });
};
