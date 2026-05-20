import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

import {
  generateAIEmail,
  generateLeadSummary,
  generateSalesSuggestions,
} from "../services/ai.service";


// GENERATE EMAIL
export const generateEmail = asyncHandler(
  async (req: Request, res: Response) => {

    const {
      leadName,
      businessType,
      discussionNotes,
      tone,
    } = req.body;

    const result =
      await generateAIEmail(
        leadName,
        businessType,
        discussionNotes,
        tone
      );

    res.status(200).json({
      success: true,
      result,
    });

  }
);


// GENERATE SUMMARY
export const generateSummary = asyncHandler(
  async (req: Request, res: Response) => {

    const { notes } = req.body;

    const result =
      await generateLeadSummary(notes);

    res.status(200).json({
      success: true,
      result,
    });

  }
);


// GENERATE SALES SUGGESTIONS
export const generateSuggestions = asyncHandler(
  async (req: Request, res: Response) => {

    const { leadDetails } = req.body;

    const result =
      await generateSalesSuggestions(
        leadDetails
      );

    res.status(200).json({
      success: true,
      result,
    });

  }
);