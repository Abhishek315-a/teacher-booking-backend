import { Router } from "express";
import { createUser, getUserSessions } from "../controllers/user.controller";
import validate from "../middleware/validate";
import { createUserSchema } from "../validations/user.validation";
import { userSessionSchema } from "../validations/session.validation";

const router = Router();

router.post("/", validate(createUserSchema), createUser);
router.get("/:id/sessions", validate(userSessionSchema), getUserSessions);

export default router;