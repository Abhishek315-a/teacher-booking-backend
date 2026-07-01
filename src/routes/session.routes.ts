import { Router } from "express";
import { bookSession, createSession, completeSession, getAvailableSessions } from "../controllers/session.controller";
import validate from "../middleware/validate";
import { bookSessionSchema, createSessionSchema, completeSessionSchema, availableSessionSchema } from "../validations/session.validation";

const router = Router();

router.post(
    "/",
    validate(createSessionSchema),
    createSession
);

router.post(
    "/:id/book",
    validate(bookSessionSchema),
    bookSession
);

router.patch(
    "/:id/complete",
    validate(completeSessionSchema),
    completeSession
);

router.get(
  "/available",
  validate(availableSessionSchema),
  getAvailableSessions
);

export default router;