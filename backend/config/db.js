// config/db.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // ← THIS LINE WAS CAUSING THE CRASH & HUGE LOG
    mongoose.set("debug", false);  // ADD THIS LINE

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (err) {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
  }
};

export default connectDB;