import dotenv from "dotenv";
import path from "path";
import { z } from "zod";

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../../.env") });

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z
    .string()
    .default("3000")
    .transform((val) => parseInt(val, 10)),
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  JWT_SECRET: z
    .string()
    .min(8, "JWT_SECRET must be at least 8 characters long"),
  JWT_ACCESS_EXPIRATION_MINUTES: z
    .string()
    .default("30")
    .transform((val) => parseInt(val, 10)),

  OPENAI_API_KEY: z.string().min(1, "OPENAI_API_KEY is required"),
  OPENAI_MODEL: z.string().default("gpt-3.5-turbo-0125"),
});

const envVars = envSchema.safeParse(process.env);

if (!envVars.success) {
  console.error(
    "Invalid environment variables:",
    JSON.stringify(envVars.error.format(), null, 2),
  );
  throw new Error("Invalid environment variables");
}

export const config = {
  env: envVars.data.NODE_ENV,
  port: envVars.data.PORT,
  mongoose: {
    url: envVars.data.MONGODB_URI,
    options: {},
  },
  jwt: {
    secret: envVars.data.JWT_SECRET,
    accessExpirationMinutes: envVars.data.JWT_ACCESS_EXPIRATION_MINUTES,
  },
  openai: {
    apiKey: envVars.data.OPENAI_API_KEY,
    model: envVars.data.OPENAI_MODEL,
  },
  insights: {
    dailyLimit: 50,
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
  },
} as const;
