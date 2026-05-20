import express from "express";

import { validate } from "../middleware/validate.middleware";

import { leadSchema } from "../validations/lead.validation";

import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
} from "../controllers/lead.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.use(protect);

router.route("/").post(validate(leadSchema), createLead).get(getLeads);

router.route("/:id").get(getLeadById).put(updateLead).delete(deleteLead);

export default router;
