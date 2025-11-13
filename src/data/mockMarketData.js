// Generate realistic market data for charts
export const generateMarketData = (minutes = 60, volatility = 0.02) => {
  const data = [];
  let basePrice = 50000 + Math.random() * 10000;
  const now = new Date();

  for (let i = minutes; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60000);
    const change = (Math.random() - 0.5) * volatility * basePrice;
    basePrice += change;

    data.push({
      timestamp: timestamp.toISOString(),
      price: Math.round(basePrice * 100) / 100,
      volume: Math.random() * 1000000,
    });
  }

  return data;
};

// Generate prediction vs actual data
export const generatePredictionData = (minutes = 60) => {
  const actualData = generateMarketData(minutes, 0.02);
  const predictionData = actualData.map((point, index) => {
    // Add some offset to create prediction
    const offset = (Math.random() - 0.5) * 200;
    return {
      ...point,
      predicted: Math.round((point.price + offset) * 100) / 100,
      actual: point.price,
    };
  });

  return predictionData;
};

// Calculate match rate between prediction and actual
export const calculateMatchRate = (predictionData) => {
  let matches = 0;
  const threshold = 0.01; // 1% threshold

  predictionData.forEach(point => {
    const diff = Math.abs(point.predicted - point.actual) / point.actual;
    if (diff <= threshold) {
      matches++;
    }
  });

  return (matches / predictionData.length) * 100;
};

// Mock live market data
export const mockLiveMarket = [
  { symbol: "BTC", price: 59843.21, change24h: 3.45, volume: "28.5B" },
  { symbol: "ETH", price: 3123.45, change24h: -1.23, volume: "15.2B" },
  { symbol: "SOL", price: 142.67, change24h: 5.67, volume: "3.8B" },
  { symbol: "AVAX", price: 38.92, change24h: 2.34, volume: "892M" },
  { symbol: "MATIC", price: 0.87, change24h: -0.56, volume: "456M" },
];

// Mock user transaction history
export const mockUserHistory = [
  {
    id: 1,
    botId: 2,
    botName: "DeepValue AI",
    amount: 1000,
    prediction: "up",
    result: "win",
    reward: 1500,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 2,
    botId: 5,
    botName: "TrendMaster 3000",
    amount: 2000,
    prediction: "up",
    result: "win",
    reward: 2800,
    timestamp: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 3,
    botId: 3,
    botName: "Quantum Predictor",
    amount: 1500,
    prediction: "down",
    result: "loss",
    reward: 0,
    timestamp: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: 4,
    botId: 6,
    botName: "ArbitrageKing",
    amount: 500,
    prediction: "up",
    result: "win",
    reward: 650,
    timestamp: new Date(Date.now() - 14400000).toISOString(),
  },
];
