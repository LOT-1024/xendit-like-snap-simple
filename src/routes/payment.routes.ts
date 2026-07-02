import { Router } from "express";
import { payment } from "../controllers/payment.controller";

const router = Router();

router.post("/invoice", payment);

export default router;