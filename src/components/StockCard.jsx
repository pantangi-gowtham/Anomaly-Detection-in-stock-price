import { motion } from 'framer-motion';

const StockCard = ({ company }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow backdrop-blur transition"
  >
    <div className="flex items-start justify-between gap-3 mb-4">
      <div>
        <h3 className="font-semibold text-white text-lg">{company.symbol}</h3>
        <p className="text-xs text-slate-400">{company.name}</p>
      </div>
      {company.anomaly && (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-1 text-xs font-semibold text-red-300">
          ⚠️ Anomaly
        </span>
      )}
    </div>
    <div className="space-y-3">
      <div>
        <p className="text-sm text-slate-400">Current Price</p>
        <p className="text-2xl font-bold text-white">${company.price.toFixed(2)}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-slate-400">Change</p>
          <p className={`text-sm font-semibold ${company.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
            {company.change}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Volume</p>
          <p className="text-sm font-semibold text-sky-300">{company.volume}</p>
        </div>
      </div>
      <div className="pt-3 border-t border-slate-700/50">
        <p className="text-xs text-slate-500">Market Cap</p>
        <p className="text-sm font-semibold text-slate-200">{company.marketCap}</p>
      </div>
    </div>
  </motion.div>
);

export default StockCard;
