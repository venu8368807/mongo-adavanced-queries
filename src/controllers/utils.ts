import { Request, Response } from "express";

export const asyncHandler =
  (fn: (req: Request, res: Response) => Promise<void | unknown>) =>
  (req: Request, res: Response) =>
    fn(req, res).catch((err) => {
      console.error(err);
      res.status(500).json({ message: "Server error", error: err.message });
    });
