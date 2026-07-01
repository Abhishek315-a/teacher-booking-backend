import { Teacher,ITeacher } from "../models/Teachers";
import ApiError from "../utils/ApiError";

export const createTeacher = async (
  teacherData: Partial<ITeacher>
) => {
  const existingTeacher = await Teacher.findOne({
    email: teacherData.email,
  });

  if (existingTeacher) {
    throw new ApiError(409, "Teacher already exists");
  }

  return await Teacher.create(teacherData);
};