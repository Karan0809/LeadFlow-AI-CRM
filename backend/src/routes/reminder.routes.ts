import express from "express";

import {
  createReminder,
  getReminders,
  getReminderById,
  updateReminder,
  deleteReminder,
} from "../controllers/reminder.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.use(protect);

router.route("/")
  .post(createReminder)
  .get(getReminders);

router.route("/:id")
  .get(getReminderById)
  .put(updateReminder)
  .delete(deleteReminder);

export default router;