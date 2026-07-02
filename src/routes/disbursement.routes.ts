import { Router } from "express";
import { disbursement } from "../controllers/disbursement.controller";

const router = Router();

router.post("/", disbursement);

export default router;