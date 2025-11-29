import express from "express";
import {
  assessFinancialRisk,
  getConsolidatedData
} from "../controllers/assessmentController.js";

const router = express.Router();

router.post("/financial-risk", assessFinancialRisk);
router.get("/consolidated/:assessmentId", getConsolidatedData);

export default router;