import express from "express";

import {
  generateEmail,
  generateSummary,
  generateSuggestions,
} from "../controllers/ai.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.use(protect);

router.post(
  "/generate-email",
  generateEmail
);

router.post(
  "/generate-summary",
  generateSummary
);

router.post(
  "/sales-suggestions",
  generateSuggestions
);

export default router;