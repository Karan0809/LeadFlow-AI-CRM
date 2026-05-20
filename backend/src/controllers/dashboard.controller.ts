import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

import Lead from "../models/lead.model";
import Reminder from "../models/reminder.model";
import Activity from "../models/activity.model";


// DASHBOARD STATS
export const getDashboardStats = asyncHandler(
  async (req: Request, res: Response) => {

    const totalLeads =
      await Lead.countDocuments();

    const convertedLeads =
      await Lead.countDocuments({
        status: "Converted",
      });

    const pendingReminders =
      await Reminder.countDocuments({
        status: "Pending",
      });

    const completedReminders =
      await Reminder.countDocuments({
        status: "Completed",
      });

    const totalActivities =
      await Activity.countDocuments();

    // FAKE REVENUE ESTIMATE
    const revenueEstimate =
      convertedLeads * 5000;

    res.status(200).json({
      success: true,

      stats: {
        totalLeads,
        convertedLeads,
        pendingReminders,
        completedReminders,
        totalActivities,
        revenueEstimate,
      },
    });

  }
);


// LEAD FUNNEL
export const getLeadFunnel = asyncHandler(
  async (req: Request, res: Response) => {

    const funnel = await Lead.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      funnel,
    });

  }
);


// LEAD SOURCE ANALYTICS
export const getLeadSources = asyncHandler(
  async (req: Request, res: Response) => {

    const sources = await Lead.aggregate([
      {
        $group: {
          _id: "$source",
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      sources,
    });

  }
);


// MONTHLY GROWTH
export const getMonthlyGrowth = asyncHandler(
  async (req: Request, res: Response) => {

    const growth = await Lead.aggregate([
      {
        $group: {
          _id: {
            month: {
              $month: "$createdAt",
            },
          },

          count: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          "_id.month": 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      growth,
    });

  }
);


// REMINDER STATS
export const getReminderStats = asyncHandler(
  async (req: Request, res: Response) => {

    const reminders = await Reminder.aggregate([
      {
        $group: {
          _id: "$status",
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      reminders,
    });

  }
);