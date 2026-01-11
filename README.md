![CI](https://github.com/kirankhetariya/ai-trading-insights-backend/actions/workflows/ci.yml/badge.svg)

# AI Trading Insights Backend

This is a backend application built with Node.js and TypeScript. It is designed to handle financial market data, generate analysis using AI, and manage trading strategies and simulations.

I developed this project to demonstrate a clean, modular backend architecture. It focuses on practical implementation details like type safety, input validation, structured logging, and secure authentication flows, serving as a comprehensive example of my backend development skills.

## Core Features

- **Authentication & Security**: JWT-based authentication with secure access control. Supports Role-Based Access Control (RBAC) to distinguish between Admin and Trader users.
- **Market Data Ingestion**: Capable of importing OHLC (Open, High, Low, Close) market data through standard JSON APIs or bulk CSV file uploads.
- **AI-Powered Insights**: Integrates with the OpenAI API to analyze market data and generate text-based trading insights.
- **Strategy Management**: Provides endpoints for users to create, update, and manage custom trading strategies.
- **Signal Generation**: Processes market data to identify potential trading signals based on defined strategies.
- **Paper Trading Simulation**: A complete module for executing virtual trades. It tracks order status and calculates Profit & Loss (PnL) without risking real capital.
- **Validation & Security**: All inputs are validated using Zod schemas. The API is secured with Helmet (headers), CORS policies, and Rate Limiting.
- **API Documentation**: Interactive API documentation available via Swagger UI.
- **Observability**: detailed request logging using Winston and a centralized error handling mechanism.

## Tech Stack

This project uses the following tools and libraries:

- **Runtime**: Node.js (v20+)
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Zod
- **Logging**: Winston
- **AI Integration**: OpenAI API
- **Tooling**: ESLint, Prettier, Husky, GitHub Actions

## Project Structure

The codebase is organized into a standard layered architecture:

```
src/
├── config/         # Environment variables and app configuration
├── constants/      # Standardized response messages and system constants
├── controllers/    # Request handlers (Input -> Service -> Response)
├── middleware/     # Auth checks, rate limiting, and global error handling
├── models/         # MongoDB schemas and data models
├── routes/         # Express router definitions
├── services/       # Business logic and database interactions
├── types/          # Shared TypeScript interface definitions
├── utils/          # Helper functions (Logger, API Error classes)
├── validations/    # Zod schemas for request input validation
└── server.ts       # Application entry point
```

## Setup & Run

### Prerequisites

- **Node.js**: v20.0.0 or higher
- **Yarn**: v1.x (Classic)
- **MongoDB**: A running instance (local or cloud)
- **OpenAI API Key**: Required for insight generation features

### Installation

Clone the repository and install the dependencies:

```bash
yarn install
```

### Configuration

The application is configured via environment variables. Create a `.env` file in the root directory (you can copy `.env.example`) and configure the following:

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode (`development` or `production`) | `development` |
| `PORT` | The port the server listens on | `3000` |
| `MONGODB_URI` | Connection string for MongoDB | - |
| `JWT_SECRET` | Secret key used to sign access tokens | - |
| `JWT_ACCESS_EXPIRATION_MINUTES` | specific time before access token expires | `30` |
| `OPENAI_API_KEY` | API key from OpenAI dashboard | - |
| `OPENAI_MODEL` | Specific model to use (e.g., `gpt-3.5-turbo`) | `gpt-3.5-turbo-0125` |

> **Warning**: The application will not start if critical variables like `MONGODB_URI` or `JWT_SECRET` are missing.

### Development Workflows

**Option A: Rapid Development (Recommended)**
Uses `tsx` to run the server directly from TypeScript source. It provides the fastest feedback loop with zero configuration.

```bash
yarn dev
```

**Option B: Production Simulation**
Compiles TypeScript with `tsc` in watch mode and uses `nodemon` to restart the server. This is useful for verifying that the build output behaves as expected.

```bash
yarn watch
```

### Build & Start

For production-like environments, compile the code to the `dist/` directory and run the optimized JavaScript files.

```bash
yarn build
yarn start
```

## API Testing (Postman)

A comprehensive Postman collection is included to strictly test the API endpoints.

1.  **Locate the file**: The collection is stored in `docs/postman_collection.json`.
2.  **Import**: Open Postman, click "Import", and select the JSON file.
3.  **Authenticate**:
    *   Send a generic `POST /auth/login` request.
    *   Copy the returned `token` (access token).
4.  **Configure**:
    *   Go to the Collection settings or the specific request's "Authorization" tab.
    *   Select "Bearer Token".
    *   Paste your token.
    *   (Alternatively, update the `accessToken` variable if the collection uses one).

Most endpoints are protected and will return `401 Unauthorized` without a valid token.

## Code Quality & Tooling

To ensure code consistency and reliability, the project includes:

-   **Linting**: Run `yarn lint` to catch potential errors using ESLint.
-   **Formatting**: Run `yarn format` to standardizing code style via Prettier.
-   **Pre-commit Hooks**: Husky ensures that all code passes linting before it can be committed.
-   **CI/CD**: GitHub Actions workflows are configured to automatically run linting and build checks on every push.

## Closing Note

This project is a representation of my approach to building backend systems. I designed it to be modular and easy to understand, prioritizing clean code and standard architectural patterns over complexity.
