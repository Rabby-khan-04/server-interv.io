import mongoose from "mongoose";
import { ENV } from "./env.js";

const MAX_RETRIES = 5;
let attempts = 0;

const connectDB = async () => {
  try {
    const mongoInstance = await mongoose.connect(ENV.MONGODB_URI, {
      autoIndex: false,
    });
    console.log(
      `✅ MONGODB CONNECTED SUCCESSFULLY. HOST: ${mongoInstance.connection.host}`
    );

    return mongoInstance;
  } catch (error) {
    attempts++;
    console.error("🚨 Initial MongoDB connection failed:", error.message);
    if (attempts > MAX_RETRIES) process.exit(1);
    setTimeout(connectDB, 5000);
  }
};

export default connectDB;
