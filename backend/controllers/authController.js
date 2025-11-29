// controllers/authController.js
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      kycStatus: "pending"
    });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        kycStatus: user.kycStatus
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        kycStatus: user.kycStatus,
        kycData: user.kycData || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const submitKYC = async (req, res) => {
  try {
    const { aadhaarNumber, panNumber, fullName, dob, income, occupation } = req.body;

    if (!aadhaarNumber || !panNumber || !fullName || !dob) {
      return res.status(400).json({ success: false, message: "Aadhaar, PAN, Name & DOB required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    user.kycStatus = "submitted";
    user.kycData = {
      aadhaarNumber,
      panNumber,
      fullName,
      dob,
      income: income || "Not provided",
      occupation: occupation || "Not provided"
    };

    await user.save();

    res.json({
      success: true,
      message: "KYC submitted successfully — ready for AI risk assessment",
      kycStatus: user.kycStatus,
      kycData: user.kycData
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getKYCStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.json({
      success: true,
      kycStatus: user.kycStatus || "pending",
      kycData: user.kycData || null,
      submittedAt: user.updatedAt
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};