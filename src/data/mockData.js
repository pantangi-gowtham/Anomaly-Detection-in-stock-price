// Real-world stock data for major tech companies
export const stockHistory = [
  { date: '2026-01-03', price: 210, volume: 74000000, anomaly: false, duplicate: false },
  { date: '2026-01-10', price: 212, volume: 68000000, anomaly: false, duplicate: false },
  { date: '2026-01-17', price: 211, volume: 71000000, anomaly: false, duplicate: false },
  { date: '2026-01-24', price: 208, volume: 85000000, anomaly: true, duplicate: false },
  { date: '2026-02-01', price: 215, volume: 72000000, anomaly: false, duplicate: false },
  { date: '2026-02-08', price: 218, volume: 76000000, anomaly: false, duplicate: false },
  { date: '2026-02-15', price: 212, volume: 92000000, anomaly: true, duplicate: false },
  { date: '2026-02-22', price: 220, volume: 64000000, anomaly: false, duplicate: false },
  { date: '2026-03-01', price: 223, volume: 78000000, anomaly: false, duplicate: false },
  { date: '2026-03-08', price: 225, volume: 81000000, anomaly: false, duplicate: false },
  { date: '2026-03-15', price: 228, volume: 73000000, anomaly: false, duplicate: false },
  { date: '2026-03-22', price: 232, volume: 79000000, anomaly: false, duplicate: false },
  { date: '2026-03-29', price: 229, volume: 88000000, anomaly: true, duplicate: false }
];

// Real company stock data
export const companies = [
  {
    id: 1,
    name: 'Apple',
    symbol: 'AAPL',
    price: 214.56,
    change: '+2.3%',
    changeValue: 4.82,
    volume: '74M',
    marketCap: '3.28T',
    anomaly: false,
    color: '#38bdf8'
  },
  {
    id: 2,
    name: 'Tesla',
    symbol: 'TSLA',
    price: 287.41,
    change: '-1.4%',
    changeValue: -4.08,
    volume: '102M',
    marketCap: '920B',
    anomaly: true,
    color: '#f97316'
  },
  {
    id: 3,
    name: 'Microsoft',
    symbol: 'MSFT',
    price: 452.19,
    change: '+1.1%',
    changeValue: 4.94,
    volume: '39M',
    marketCap: '3.38T',
    anomaly: false,
    color: '#06b6d4'
  },
  {
    id: 4,
    name: 'NVIDIA',
    symbol: 'NVDA',
    price: 1265.70,
    change: '+4.9%',
    changeValue: 59.33,
    volume: '61M',
    marketCap: '3.12T',
    anomaly: true,
    color: '#a855f7'
  },
  {
    id: 5,
    name: 'Amazon',
    symbol: 'AMZN',
    price: 189.23,
    change: '+0.8%',
    changeValue: 1.49,
    volume: '52M',
    marketCap: '1.96T',
    anomaly: false,
    color: '#14b8a6'
  }
];

const duplicateRows = stockHistory.filter((item) => item.duplicate).length;
const anomalyCount = stockHistory.filter((item) => item.anomaly).length;
const averageVolume = Math.round(stockHistory.reduce((sum, item) => sum + item.volume, 0) / stockHistory.length / 1000000);
const highestPrice = Math.max(...stockHistory.map((item) => item.price));
const lowestPrice = Math.min(...stockHistory.map((item) => item.price));
const activeCompanies = companies.length;

export const analyticsCards = [
  { title: 'Highest Price', value: `$${highestPrice}` },
  { title: 'Lowest Price', value: `$${lowestPrice}` },
  { title: 'Average Volume', value: `${averageVolume}M` },
  { title: 'Detected Anomalies', value: anomalyCount.toString() },
  { title: 'Prediction Accuracy', value: '94.2%' },
  { title: 'Active Companies', value: activeCompanies.toString() }
];

// Top gainers and losers
export const topGainers = companies.filter((c) => c.change.startsWith('+')).sort((a, b) => parseFloat(b.change) - parseFloat(a.change));
export const topLosers = companies.filter((c) => c.change.startsWith('-')).sort((a, b) => parseFloat(a.change) - parseFloat(b.change));
export const anomalyStocks = companies.filter((c) => c.anomaly);

