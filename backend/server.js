// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import aiRoutes from "./routes/aiRoutes.js"; 
// (Later you can add: authRoutes, assessmentRoutes, etc.)

dotenv.config();

const app = express();

// =========================
// GLOBAL MIDDLEWARE
// =========================
app.use(cors({
  origin: "http://localhost:5173",   // Frontend (Vite)
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true }));

// =========================
// API ROUTES
// =========================
app.use("/api/ai", aiRoutes);

// =========================
// DEFAULT HOME ROUTE
// =========================
app.get("/", (req, res) => {
  res.send("<h1>🚀 ArthNiti Backend Running Successfully</h1>");
});

// =========================
// START SERVER
// =========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
