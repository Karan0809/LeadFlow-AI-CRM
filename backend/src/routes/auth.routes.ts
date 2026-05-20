import express from "express";
import { validate } from "../middleware/validate.middleware";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/auth.controller";

import { protect } from "../middleware/auth.middleware";
import { loginSchema, registerSchema } from "../validations/auth.validation";

const router = express.Router();

router.post("/register", validate(registerSchema),registerUser);

router.post("/login", validate(loginSchema), loginUser);

router.get("/me", protect, getCurrentUser);

router.post("/logout", logoutUser);

export default router;
