import express from "express";

import {
  createActivity,
  getActivitiesByLead,
  deleteActivity,
} from "../controllers/activity.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.use(protect);

router.post("/", createActivity);

router.get("/:leadId", getActivitiesByLead);

router.delete("/:id", deleteActivity);

export default router;