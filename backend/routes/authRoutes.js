// routes/authRoutes.js
import express from "express";
import {
  signUp,
  signIn,
  submitKYC,
  getKYCStatus
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";  // ← ADD THIS LINE

const router = express.Router();

router.post("/signup", signUp);
router.post("/signin", signIn);

// ←←← THESE TWO LINES WERE MISSING protect ←←←
router.post("/kyc/submit", protect, submitKYC);
router.get("/kyc/status/:kycId", protect, getKYCStatus);  // or just /status if you want

export default router;