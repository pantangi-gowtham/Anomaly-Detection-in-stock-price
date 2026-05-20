import { motion } from 'framer-motion';
import { companies, topGainers, anomalyStocks } from '../data/mockData';

const Sidebar = () => (
  <div className="space-y-6">
    <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
      <h3 className="text-lg font-semibold text-white mb-4">Filter & Search</h3>
      <div className="space-y-3 text-sm text-slate-300">
        <label className="block">
          <span className="mb-2 block text-slate-400 text-xs font-semibold">Select Stock</span>
          <select className="w-full rounded-2xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none border border-slate-700/50 focus:border-sky-500/50 transition">
            <option>-- All Stocks --</option>
            {companies.map((c) => (
              <option key={c.id}>{c.symbol} - {c.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-slate-400 text-xs font-semibold">Date Range</span>
          <input type="date" className="w-full rounded-2xl bg-slate-950/80 px-4 py-3 text-slate-100 outline-none border border-slate-700/50 focus:border-sky-500/50 transition" />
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
        {topGainers.slice(0, 3).map((stock) => (
          <motion.div
            key={stock.id}
            whileHover={{ x: 4 }}
            className="rounded-2xl bg-slate-950/70 p-3 cursor-pointer hover:border-green-500/30 border border-slate-700/30 transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">{stock.symbol}</p>
                <p className="text-xs text-slate-400">${stock.price}</p>
              </div>
              <p className="text-sm font-bold text-green-400">{stock.change}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </aside>

    <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
      <h3 className="text-lg font-semibold text-white mb-4">Anomalies Detected</h3>
      <div className="space-y-2">
        {anomalyStocks.map((stock) => (
          <motion.div
            key={stock.id}
            whileHover={{ x: 4 }}
            className="rounded-2xl bg-red-950/20 p-3 cursor-pointer hover:bg-red-950/30 border border-red-800/30 transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-red-300">{stock.symbol}</p>
                <p className="text-xs text-slate-400">${stock.price}</p>
              </div>
              <span className="text-xs font-bold text-red-400">⚠️ Alert</span>
            </div>
          </motion.div>
        ))}
      </div>
    </aside>
  </div>
);

export default Sidebar;

