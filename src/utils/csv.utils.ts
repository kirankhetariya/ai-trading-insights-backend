import fs from "fs";
import csv from "csv-parser";

export const parseMarketDataCsv = (filePath: string): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const results: any[] = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) =>
        results.push({
          timestamp: data.timestamp || data.Date || data.time,
          open: parseFloat(data.open || data.Open),
          high: parseFloat(data.high || data.High),
          low: parseFloat(data.low || data.Low),
          close: parseFloat(data.close || data.Close),
          volume: parseFloat(data.volume || data.Volume),
        }),
      )
      .on("end", () => {
        const validData = results.filter((r) => !isNaN(r.close) && r.timestamp);
        resolve(validData);
      })
      .on("error", (error) => reject(error));
  });
};
