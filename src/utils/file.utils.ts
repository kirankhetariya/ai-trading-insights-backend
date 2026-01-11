import fs from "fs";
import { logger } from "@utils/logger";

export const safeUnlink = (filePath: string): void => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    logger.error(`Failed to safely delete file at ${filePath}:`, error);
  }
};
