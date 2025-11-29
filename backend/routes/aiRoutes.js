// routes/aiRoutes.js
import express from "express";
import { runAI } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/ask-ai", protect, runAI);  // ← NOW PROTECTED!

export default router;