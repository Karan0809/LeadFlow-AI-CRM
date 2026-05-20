import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import User from "../models/user.model";

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  try {

    const token = req.cookies.token;

    if (!token) {
      res.status(401);
      throw new Error("Not authorized");
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { id: string };

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      res.status(401);
      throw new Error("User not found");
    }

    (req as any).user = user;

    next();

  } catch (error) {

    res.status(401);
    throw new Error("Unauthorized");

  }
};