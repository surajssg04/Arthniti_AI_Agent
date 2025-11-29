// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  kycStatus: {
    type: String,
    enum: ["pending", "submitted", "verified", "rejected"],
    default: "pending"
  },
  kycData: {
    aadhaarNumber: String,
    panNumber: String,
    fullName: String,
    dob: String,
    income: String,
    occupation: String
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);