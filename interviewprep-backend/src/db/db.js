import mongoose from "mongoose";
import { env } from "../config/env.js";

const connnectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(env.MONGODB_URI);
    console.log(
      `MongoDB connected successfully: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection failed", error);
    process.exit(1);
  }
}

export { connnectDB }