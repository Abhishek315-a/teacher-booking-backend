import User, { IUser } from "../models/Users";
import ApiError from "../utils/ApiError";

export const createUser = async (userData: Partial<IUser>) => {
  const existingUser = await User.findOne({ email: userData.email });

  if (existingUser) {
    throw new ApiError(409, "Email already exists");
  }

  const user = await User.create(userData);

  return user;
};