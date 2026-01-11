export const calculateEMA = (data: number[], period: number): number[] => {
  if (data.length < period) return [];

  const k = 2 / (period + 1);

  // Initial EMA seed using the first data point
  const ema: number[] = [data[0]];

  for (let i = 1; i < data.length; i++) {
    const value = data[i] * k + ema[i - 1] * (1 - k);
    ema.push(value);
  }

  return ema;
};

export const calculateRSI = (
  closePrices: number[],
  period: number = 14,
): number[] => {
  if (closePrices.length <= period) return [];

  let gains = 0;
  let losses = 0;

  // Calculate initial average gain and loss for the first period
  for (let i = 1; i <= period; i++) {
    const diff = closePrices[i] - closePrices[i - 1];
    if (diff > 0) gains += diff;
    else losses -= diff;
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  const rsi: number[] = [];

  // RSI values are calculated starting after the initial period window
  for (let i = period + 1; i < closePrices.length; i++) {
    const diff = closePrices[i] - closePrices[i - 1];
    const currentGain = diff > 0 ? diff : 0;
    const currentLoss = diff < 0 ? -diff : 0;

    avgGain = (avgGain * (period - 1) + currentGain) / period;
    avgLoss = (avgLoss * (period - 1) + currentLoss) / period;

    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
    rsi.push(100 - 100 / (1 + rs));
  }

  return rsi;
};

export const getLastValue = (arr: number[]): number | null => {
  return arr.length > 0 ? arr[arr.length - 1] : null;
};
