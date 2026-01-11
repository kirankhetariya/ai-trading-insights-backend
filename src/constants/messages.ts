export const MESSAGES = {
  AUTH: {
    REGISTER_SUCCESS: "User registered successfully",
    LOGIN_SUCCESS: "Login successful",
    UNAUTHORIZED: "Authentication required",
    TOKEN_INVALID: "Token is invalid or has expired",
    FORBIDDEN: "You do not have permission to access this resource",
    NOT_AUTHENTICATED: "User is not authenticated",
    EMAIL_TAKEN: "Email address is already in use",
    INVALID_CREDENTIALS: "Invalid email or password",
    LOGOUT_SUCCESS: "Logout successful",
  },

  USER: {
    PROFILE_GET: "User profile retrieved successfully",
    PROFILE_UPDATE: "User profile updated successfully",
    LIST_SUCCESS: "Users retrieved successfully",
    DELETE_SUCCESS: "User deleted successfully",
    NOT_FOUND: "User not found",
  },

  COMMON: {
    INTERNAL_ERROR: "An unexpected error occurred",
    VALIDATION_ERROR: "Validation failed",
    NOT_FOUND: "Requested resource not found",
    INVALID_ID: "Invalid resource identifier",
  },

  TRADE: {
    OPEN_SUCCESS: "Paper trade opened successfully",
    CLOSE_SUCCESS: "Paper trade closed successfully",
    LIST_SUCCESS: "Trades retrieved successfully",
    STATS_SUCCESS: "Trade statistics retrieved successfully",
    DELETE_SUCCESS: "Trade deleted successfully",
    NOT_FOUND: "Trade not found",
    ALREADY_CLOSED: "Trade has already been closed",
    DAILY_LIMIT: "Daily paper trade limit reached",
  },

  MARKET: {
    UPLOAD_SUCCESS: "Market data processed successfully",
    NO_FILE: "No file was uploaded",
    MISSING_PARAMS: "Symbol and timeframe are required",
    CSV_ERROR: "Failed to process CSV data",
    CSV_READ_ERROR: "Failed to read CSV file",
    RETRIEVE_SUCCESS: "Market data retrieved successfully",
    INSUFFICIENT_DATA: "Not enough market data available",
    INVALID_SYMBOL: "Invalid symbol provided",
  },

  SIGNAL: {
    GENERATE_SUCCESS: "Signal generated successfully",
    LIST_SUCCESS: "Signals retrieved successfully",
    INSUFFICIENT_DATA:
      "Insufficient market data. At least 50 candle intervals are required to generate a signal.",
  },

  STRATEGY: {
    CREATE_SUCCESS: "Strategy created successfully",
    LIST_SUCCESS: "Strategies retrieved successfully",
    GET_SUCCESS: "Strategy retrieved successfully",
    UPDATE_SUCCESS: "Strategy updated successfully",
    DELETE_SUCCESS: "Strategy deleted successfully",
    NOT_ACTIVE: "Strategy is currently inactive",
    NOT_FOUND: "Strategy not found",
  },

  INSIGHT: {
    GENERATE_SUCCESS: "Insight generated successfully",
    LIST_SUCCESS: "Insights retrieved successfully",
    DAILY_LIMIT: "Daily insight generation limit reached",
    EMPTY_RESPONSE: "AI model returned an empty response",
    GENERATE_FAIL: "Failed to generate insight",
    PARSE_ERROR: "Failed to parse AI response",
    INSUFFICIENT_DATA:
      "Insufficient market data. At least 10 candle intervals are required to generate an insight.",
  },
} as const;
