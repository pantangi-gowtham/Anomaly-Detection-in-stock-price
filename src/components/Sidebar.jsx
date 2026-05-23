import { motion } from 'framer-motion';

const STOCK_OPTIONS = [
  { id: 1, ticker: 'AAPL', label: 'Apple Inc.' },
  { id: 2, ticker: 'TSLA', label: 'Tesla Inc.' },
  { id: 3, ticker: 'MSFT', label: 'Microsoft Corporation' },
  { id: 4, ticker: 'NVDA', label: 'NVIDIA Corporation' },
  { id: 5, ticker: 'AMZN', label: 'Amazon.com Inc.' }
];

const Sidebar = ({ selectedTicker, onSelectTicker, stockCards = [] }) => {
  const topGainers = stockCards
    .filter((stock) => typeof stock.change === 'string' && stock.change.startsWith('+'))
    .slice(0, 3);

  const anomalyStocks = stockCards.filter((stock) => stock.anomaly).slice(0, 3);

  return (
    <div className="space-y-6">
      <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
        <h3 className="text-lg font-semibold text-white mb-4">Filter & Search</h3>
        <div className="space-y-3 text-sm text-slate-300">
          <label className="block">
            <span className="mb-2 block text-slate-400 text-xs font-semibold">Select Stock</span>
            <select
              value={selectedTicker}
              onChange={(event) => onSelectTicker(event.target.value)}
              className="w-full rounded-2xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none border border-slate-700/50 focus:border-sky-500/50 transition"
            >
              <option value="">-- Select Stock --</option>
              {STOCK_OPTIONS.map((stock) => (
                <option key={stock.id} value={stock.ticker}>
                  {stock.ticker} - {stock.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-slate-400 text-xs font-semibold">Date Range</span>
            <input
              type="date"
              className="w-full rounded-2xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none border border-slate-700/50 focus:border-sky-500/50 transition"
            />
          </label>
          <label className="flex items-center gap-3 rounded-2xl bg-slate-950/70 px-4 py-3 cursor-pointer hover:bg-slate-950/90 transition">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-800" />
            <span className="text-slate-200 text-sm">Show Anomalies Only</span>
          </label>
          <label className="flex items-center gap-3 rounded-2xl bg-slate-950/70 px-4 py-3 cursor-pointer hover:bg-slate-950/90 transition">
            <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-800" />
            <span className="text-slate-200 text-sm">Show Top Gainers</span>
          </label>
        </div>
      </aside>

      <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
        <h3 className="text-lg font-semibold text-white mb-4">Top Gainers</h3>
        <div className="space-y-2">
          {topGainers.length > 0 ? (
            topGainers.map((stock) => (
              <motion.div
                key={stock.ticker}
                whileHover={{ x: 4 }}
                className="rounded-2xl bg-slate-950/70 p-3 cursor-pointer hover:border-green-500/30 border border-slate-700/30 transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{stock.ticker}</p>
                    <p className="text-xs text-slate-400">{stock.name || 'Live price'}</p>
                  </div>
                  <p className="text-sm font-bold text-green-400">{stock.change}</p>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-sm text-slate-400">No live gainers available yet.</p>
          )}
        </div>
      </aside>

      <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
        <h3 className="text-lg font-semibold text-white mb-4">Anomalies Detected</h3>
        <div className="space-y-2">
          {anomalyStocks.length > 0 ? (
            anomalyStocks.map((stock) => (
              <motion.div
                key={stock.ticker}
                whileHover={{ x: 4 }}
                className="rounded-2xl bg-red-950/20 p-3 cursor-pointer hover:bg-red-950/30 border border-red-800/30 transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-red-300">{stock.ticker}</p>
                    <p className="text-xs text-slate-400">{stock.name || 'Anomaly alert'}</p>
                  </div>
                  <span className="text-xs font-bold text-red-400">⚠️ Alert</span>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-sm text-slate-400">No anomalies detected in current stocks.</p>
          )}
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;

