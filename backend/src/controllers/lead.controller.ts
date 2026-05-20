import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

import Lead from "../models/lead.model";


// CREATE LEAD
export const createLead = asyncHandler(
  async (req: Request, res: Response) => {

    const lead = await Lead.create({
      ...req.body,
      assignedTo: (req as any).user._id,
    });

    res.status(201).json({
      success: true,
      message: "Lead created successfully",
      lead,
    });

  }
);


// GET ALL LEADS
export const getLeads = asyncHandler(
  async (req: Request, res: Response) => {

    const {
      search,
      status,
      priority,
      page = 1,
      limit = 10,
    } = req.query;

    const query: any = {};

    // SEARCH
    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          company: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // FILTERS
    if (status) {
      query.status = status;
    }

    if (priority) {
      query.priority = priority;
    }

    const skip =
      (Number(page) - 1) * Number(limit);

    const leads = await Lead.find(query)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalLeads =
      await Lead.countDocuments(query);

    res.status(200).json({
      success: true,
      totalLeads,
      currentPage: Number(page),
      totalPages: Math.ceil(
        totalLeads / Number(limit)
      ),
      leads,
    });

  }
);


// GET SINGLE LEAD
export const getLeadById = asyncHandler(
  async (req: Request, res: Response) => {

    const lead = await Lead.findById(
      req.params.id
    ).populate("assignedTo", "name email");

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    res.status(200).json({
      success: true,
      lead,
    });

  }
);


// UPDATE LEAD
export const updateLead = asyncHandler(
  async (req: Request, res: Response) => {

    const lead = await Lead.findById(
      req.params.id
    );

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    const updatedLead =
      await Lead.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      lead: updatedLead,
    });

  }
);


// DELETE LEAD
export const deleteLead = asyncHandler(
  async (req: Request, res: Response) => {

    const lead = await Lead.findById(
      req.params.id
    );

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    await lead.deleteOne();

    res.status(200).json({
      success: true,
      message: "Lead deleted successfully",
    });

  }
);