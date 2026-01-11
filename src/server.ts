import "./alias-init";
import { config } from "@config/index";
import { logger } from "@utils/logger";
import app from "./app";
import connectDB from "@config/database";

const PORT = config.port;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
