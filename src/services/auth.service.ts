import bcrypt from "bcryptjs";
import { User } from "@models/user.model";
import {
  RegisterUserDto,
  LoginUserDto,
  AuthResponse,
} from "@app-types/auth.types";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";
import { auditService } from "@services/audit.service";
import { AuditContext } from "@app-types/audit.types";
import { config } from "@config/index";
import { generateAccessToken } from "@utils/auth.utils";

const registerUser = async (
  userBody: RegisterUserDto,
): Promise<AuthResponse> => {
  const existingUser = await User.findOne({ email: userBody.email });
  if (existingUser) {
    throw new ApiError(httpStatus.CONFLICT, MESSAGES.AUTH.EMAIL_TAKEN);
  }

  const hashedPassword = await bcrypt.hash(userBody.password, 10);

  const user = await User.create({
    ...userBody,
    password: hashedPassword,
  });

  const token = generateAccessToken(user.id, user.role);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    tokens: {
      access: {
        token,
        expires: `${config.jwt.accessExpirationMinutes}m`,
      },
    },
  };
};

const loginUser = async (
  loginBody: LoginUserDto,
  context: AuditContext,
): Promise<AuthResponse> => {
  const user = await User.findOne({ email: loginBody.email }).select(
    "+password",
  );

  if (!user || !user.password) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      MESSAGES.AUTH.INVALID_CREDENTIALS,
    );
  }

  const isPasswordMatch = await bcrypt.compare(
    loginBody.password,
    user.password,
  );

  if (!isPasswordMatch) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      MESSAGES.AUTH.INVALID_CREDENTIALS,
    );
  }

  const token = generateAccessToken(user.id, user.role);

  auditService.logAuditEvent({
    ...context,
    userId: user.id,
    action: "USER_LOGIN",
    entityType: "User",
    entityId: user.id,
  });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    tokens: {
      access: {
        token,
        expires: `${config.jwt.accessExpirationMinutes}m`,
      },
    },
  };
};

export const authService = {
  registerUser,
  loginUser,
};
