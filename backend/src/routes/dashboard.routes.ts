import express from "express";

import {
  getDashboardStats,
  getLeadFunnel,
  getLeadSources,
  getMonthlyGrowth,
  getReminderStats,
} from "../controllers/dashboard.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.use(protect);

router.get("/stats", getDashboardStats);

router.get("/lead-funnel", getLeadFunnel);

router.get("/lead-sources", getLeadSources);

router.get("/monthly-growth", getMonthlyGrowth);

router.get("/reminder-stats", getReminderStats);

export default router;