import { NotFoundError } from "../helpers/apiError";
import User, { UserDocument } from "../models/User";

const createUserService = async (user: UserDocument): Promise<UserDocument> => {
  return await user.save();
};

// Returns null instead of throwing, so the caller decides what "not found" means
const findUserByEmail = async (
  userEmail: string
): Promise<UserDocument | null> => {
  return await User.findOne({ email: userEmail.toLowerCase().trim() });
};

const findUserById = async (userId: string): Promise<UserDocument | null> => {
  return await User.findById(userId);
};

const updateUser = async (
  userId: string,
  update: Partial<Pick<UserDocument, "firstName" | "lastName">>
): Promise<UserDocument> => {
  const foundUser = await User.findByIdAndUpdate(userId, update, {
    new: true,
    runValidators: true,
  });

  if (!foundUser) {
    throw new NotFoundError(`User ${userId} not found`);
  }
  return foundUser;
};

export default { createUserService, findUserByEmail, findUserById, updateUser };
