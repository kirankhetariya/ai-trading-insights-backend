import { config } from "@config/index";

export const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "AI Trading Insights API",
    version: "1.0.0",
    description: "Generate an AI-based insight using recent market data",
    license: {
      name: "ISC License",
      url: "https://opensource.org/licenses/ISC",
    },
    contact: {
      name: "Backend Engineering",
    },
  },
  servers: [
    {
      url: `http://localhost:${config.port}/api/v1`,
      description: "Development Server",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
};

export const swaggerOptions = {
  swaggerDefinition,
  apis: ["src/routes/*.ts", "src/routes/v1/*.ts", "src/models/*.ts"],
};
