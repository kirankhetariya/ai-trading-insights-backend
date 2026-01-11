import { User } from "@models/user.model";
import { IUser } from "@app-types/user.types";
import { ApiError } from "@utils/ApiError";
import { httpStatus } from "@utils/httpStatus";
import { MESSAGES } from "@constants/messages";

const getUserById = async (id: string): Promise<IUser> => {
  const user = await User.findById(id);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, MESSAGES.USER.NOT_FOUND);
  }
  return user;
};

const updateUserById = async (
  id: string,
  updateBody: Partial<IUser>,
): Promise<IUser> => {
  const user = await getUserById(id);

  if (updateBody.email) {
    const existingUser = await User.findOne({ email: updateBody.email });
    if (existingUser && existingUser.id !== id) {
      throw new ApiError(httpStatus.CONFLICT, MESSAGES.AUTH.EMAIL_TAKEN);
    }
  }

  Object.assign(user, updateBody);
  await user.save();
  return user;
};

const queryUsers = async (): Promise<IUser[]> => {
  const users = await User.find();
  return users;
};

const deleteUser = async (userId: string): Promise<void> => {
  const user = await getUserById(userId);
  user.isDeleted = true;
  user.deletedAt = new Date();
  await user.save();
};

export const userService = {
  getUserById,
  updateUserById,
  queryUsers,
  deleteUser,
};
