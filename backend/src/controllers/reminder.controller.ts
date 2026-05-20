import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

import Reminder from "../models/reminder.model";
import Lead from "../models/lead.model";


// CREATE REMINDER
export const createReminder = asyncHandler(
  async (req: Request, res: Response) => {

    const {
      leadId,
      title,
      description,
      dueDate,
      priority,
    } = req.body;

    const lead = await Lead.findById(leadId);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    const reminder = await Reminder.create({
      leadId,
      title,
      description,
      dueDate,
      priority,
      createdBy: (req as any).user._id,
    });

    res.status(201).json({
      success: true,
      message: "Reminder created successfully",
      reminder,
    });

  }
);


// GET ALL REMINDERS
export const getReminders = asyncHandler(
  async (req: Request, res: Response) => {

    const reminders = await Reminder.find()
      .populate("leadId", "name company")
      .populate("createdBy", "name email")
      .sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      count: reminders.length,
      reminders,
    });

  }
);


// GET SINGLE REMINDER
export const getReminderById = asyncHandler(
  async (req: Request, res: Response) => {

    const reminder = await Reminder.findById(
      req.params.id
    )
      .populate("leadId", "name company")
      .populate("createdBy", "name email");

    if (!reminder) {
      res.status(404);
      throw new Error("Reminder not found");
    }

    res.status(200).json({
      success: true,
      reminder,
    });

  }
);


// UPDATE REMINDER
export const updateReminder = asyncHandler(
  async (req: Request, res: Response) => {

    const reminder = await Reminder.findById(
      req.params.id
    );

    if (!reminder) {
      res.status(404);
      throw new Error("Reminder not found");
    }

    const updatedReminder =
      await Reminder.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      message: "Reminder updated successfully",
      reminder: updatedReminder,
    });

  }
);


// DELETE REMINDER
export const deleteReminder = asyncHandler(
  async (req: Request, res: Response) => {

    const reminder = await Reminder.findById(
      req.params.id
    );

    if (!reminder) {
      res.status(404);
      throw new Error("Reminder not found");
    }

    await reminder.deleteOne();

    res.status(200).json({
      success: true,
      message: "Reminder deleted successfully",
    });

  }
);