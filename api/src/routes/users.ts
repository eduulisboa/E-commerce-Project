import { Router } from "express";

import {
  createUser,
  getMe,
  logInWithPassword,
  updateUserController,
} from "../controllers/users";
import { requireAuth, requireSameUser } from "../middlewares/auth";

const router = Router();

router.post("/", createUser);
router.post("/login", logInWithPassword);
router.get("/me", requireAuth, getMe);
router.put("/:id", requireAuth, requireSameUser, updateUserController);

export default router;
