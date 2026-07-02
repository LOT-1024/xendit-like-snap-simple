import type { Request, Response } from "express";
import { createInvoice } from "../services/payment.service";

export async function payment(req: Request, res: Response) {
  try {
    const invoice = await createInvoice(req.body);

    res.status(201).json(invoice);
  } catch (err) {
    res.status(400).json({
      message: "Failed to create invoice",
      error: err instanceof Error ? err.message : err,
    });
  }
}