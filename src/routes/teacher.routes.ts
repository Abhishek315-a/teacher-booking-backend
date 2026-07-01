import { Router } from "express";
import { createTeacher } from "../controllers/teacher.controller";
import validate from "../middleware/validate";
import { createTeacherSchema } from "../validations/teacher.validation";

const router = Router();

router.post(
  "/",
  validate(createTeacherSchema),
  createTeacher
);

export default router;