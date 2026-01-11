import mongoose from "mongoose";
import { config } from "@config/index";
import { logger } from "@utils/logger";

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(config.mongoose.url);
    logger.info("MongoDB Connected Successfully");
  } catch (error) {
    logger.error("MongoDB Connection Error:", error);
    process.exit(1);
  }
};

export default connectDB;
