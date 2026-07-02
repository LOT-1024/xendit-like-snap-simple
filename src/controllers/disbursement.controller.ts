import type { Request, Response } from "express";
import { createDisbursement } from "../services/disbursement.service";

export async function disbursement(req: Request, res: Response) {
  try {
    const result = await createDisbursement(req.body);

    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({
      message: "Failed to create disbursement",
      error: err instanceof Error ? err.message : err,
    });
  }
}