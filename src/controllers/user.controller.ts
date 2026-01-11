import { Request, Response } from "express";
import { userService } from "@services/user.service";
import { asyncHandler } from "@utils/asyncHandler";
import { sendResponse } from "@utils/responseHandler";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const getUserProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.getUserById(req.user!.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.USER.PROFILE_GET,
    data: user,
  });
});

const updateUserProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.updateUserById(req.user!.id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.USER.PROFILE_UPDATE,
    data: user,
  });
});

const listUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await userService.queryUsers();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    message: MESSAGES.USER.LIST_SUCCESS,
    data: users,
  });
});

const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await userService.deleteUser(req.params.userId || req.user!.id);
  sendResponse(res, {
    statusCode: httpStatus.NO_CONTENT,
    message: MESSAGES.USER.DELETE_SUCCESS,
  });
});

export const userController = {
  getUserProfile,
  updateUserProfile,
  listUsers,
  deleteUser,
};
