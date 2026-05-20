import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

import Activity from "../models/activity.model";
import Lead from "../models/lead.model";


// CREATE ACTIVITY
export const createActivity = asyncHandler(
  async (req: Request, res: Response) => {

    const {
      leadId,
      type,
      description,
    } = req.body;

    // CHECK LEAD
    const lead = await Lead.findById(leadId);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    const activity = await Activity.create({
      leadId,
      type,
      description,
      createdBy: (req as any).user._id,
    });

    res.status(201).json({
      success: true,
      message: "Activity added successfully",
      activity,
    });

  }
);


// GET ACTIVITIES BY LEAD
export const getActivitiesByLead = asyncHandler(
  async (req: Request, res: Response) => {

    const activities = await Activity.find({
      leadId: req.params.leadId,
    })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });

  }
);


// DELETE ACTIVITY
export const deleteActivity = asyncHandler(
  async (req: Request, res: Response) => {

    const activity = await Activity.findById(
      req.params.id
    );

    if (!activity) {
      res.status(404);
      throw new Error("Activity not found");
    }

    await activity.deleteOne();

    res.status(200).json({
      success: true,
      message: "Activity deleted successfully",
    });

  }
);