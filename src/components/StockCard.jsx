import { motion } from 'framer-motion';

const StockCard = ({ company, onClick }) => {
  const price = company.price != null ? Number(company.price) : null;
  const changeValue = company.change != null ? String(company.change) : 'N/A';
  const changeIsPositive = changeValue.startsWith('+');
  const changeClass = changeValue.startsWith('-') ? 'text-red-400' : 'text-emerald-400';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow backdrop-blur transition ${onClick ? 'cursor-pointer hover:border-sky-400/50' : ''}`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-semibold text-white text-lg">{company.symbol}</h3>
          <p className="text-xs text-slate-400">{company.name || company.symbol}</p>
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
          <p className="text-2xl font-bold text-white">{price != null ? `$${price.toFixed(2)}` : 'N/A'}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-slate-400">Change</p>
            <p className={`text-sm font-semibold ${changeClass}`}>
              {changeValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Volume</p>
            <p className="text-sm font-semibold text-sky-300">{company.volume != null ? String(company.volume) : 'N/A'}</p>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-700/50">
          <p className="text-xs text-slate-500">Market Cap</p>
          <p className="text-sm font-semibold text-slate-200">{company.marketCap || 'N/A'}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default StockCard;
