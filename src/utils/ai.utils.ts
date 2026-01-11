import { IStrategy } from "@app-types/strategy.types";

export const generatePrompt = (strategy: IStrategy, marketData: any[]) => {
  return `
    Act as an expert financial analyst. Analyze the provided market data based on the following strategy rules.
    
    STRATEGY: ${strategy.name}
    Symbol: ${strategy.symbol}
    Timeframe: ${strategy.timeframe}
    Entry Rules: ${strategy.entryRules}
    Exit Rules: ${strategy.exitRules}
    Indicators: ${JSON.stringify(strategy.indicators)}

    MARKET DATA (Last ${marketData.length} periods):
    ${JSON.stringify(
      marketData.map((d) => ({
        time: d.timestamp,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
        volume: d.volume,
      })),
    )}

    TASK:
    Evaluate if there is a clear trading signal based STRICTLY on the strategy rules and data.
    
    RESPONSE FORMAT (JSON ONLY):
    {
      "signal": "BUY" | "SELL" | "HOLD",
      "confidence": number (0-100),
      "reasoning": "Concise explanation citing specific rules and values"
    }
  `;
};
