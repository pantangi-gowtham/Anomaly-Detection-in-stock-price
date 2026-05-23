import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useBackendHealth, useFeaturedPrices, useStockAnalysis } from '../hooks';

const features = [
  { title: 'Real-Time Market Insights', description: 'Monitor U.S. equities, earnings reactions, and macro-driven momentum as it happens.' },
  { title: 'AI Anomaly Detection', description: 'Automatically flag unusual price swings and volume spikes across live stocks.' },
  { title: 'Industry Pulse', description: 'Follow semiconductor, cloud, and consumer tech leaders with focused signals.' },
  { title: 'Actionable Signals', description: 'Surface the most meaningful deviations so you can review them fast.' }
];

const chartData = [
  { date: '05-08', price: 910, volume: 103 },
  { date: '05-11', price: 924, volume: 118 },
  { date: '05-14', price: 939, volume: 127 },
  { date: '05-17', price: 955, volume: 142 },
  { date: '05-20', price: 948, volume: 136 },
  { date: '05-22', price: 963, volume: 149 },
  { date: '05-23', price: 972, volume: 158 },
];

const FEATURED_TICKERS = ['NVDA', 'AAPL', 'MSFT'];
const ANOMALY_TICKER = 'RIVN';

const staticTopGainers = [
  { id: 1, symbol: 'NVDA', name: 'NVIDIA Corp.', price: '1265.70', change: '+3.8%' },
  { id: 2, symbol: 'AAPL', name: 'Apple Inc.', price: '214.56', change: '+1.7%' },
  { id: 3, symbol: 'MSFT', name: 'Microsoft Corp.', price: '452.19', change: '+1.2%' },
];

const staticAnomalyStocks = [
  { id: 1, symbol: 'RIVN', name: 'Rivian Automotive', price: '28.92', change: '+11.5%', note: 'Volume surge after earnings beat' },
];

const Home = () => {
  const { prices: featuredPrices, loading: featuredLoading } = useFeaturedPrices(FEATURED_TICKERS);
  const { data: anomalyData, loading: anomalyLoading } = useStockAnalysis(ANOMALY_TICKER, 90);
  const { healthy, loading: healthLoading } = useBackendHealth();

  const analyticsCards = [
    { title: 'Current Trend', value: '+2.6% weekly' },
    { title: 'Market Pulse', value: 'Tech & AI stocks' },
    {
      title: 'Live anomalies',
      value: anomalyLoading
        ? 'Loading…'
        : anomalyData
        ? `${anomalyData.statistics.anomaly_count} alerts`
        : 'Awaiting data',
    },
    {
      title: 'Backend status',
      value: healthLoading ? 'Checking…' : healthy ? 'Online' : 'Offline',
    },
  ];

  const topGainers = featuredPrices.length
    ? featuredPrices.map((stock, index) => ({
        id: index,
        symbol: stock.ticker,
        name: stock.ticker,
        price: stock.price.toFixed(2),
        change: `${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%`,
      }))
    : staticTopGainers;

  const anomalyStocks = anomalyData
    ? [
        {
          id: 1,
          symbol: ANOMALY_TICKER,
          name: 'Rivian Automotive',
          price: anomalyData.current_price.toFixed(2),
          change: `${anomalyData.statistics.anomaly_count > 0 ? '+' : ''}0.0%`,
          note: `Detected ${anomalyData.statistics.anomaly_count} anomalies over the last ${anomalyData.period.total_days} days`,
        },
      ]
    : staticAnomalyStocks;

  return (
  <main className="mx-auto max-w-7xl px-6 py-12">
    <section className="grid gap-12 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
      <motion.div initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
        <span className="inline-flex rounded-full bg-sky-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">
          AI stock intelligence
        </span>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Track today’s biggest movers, anomalies, and earnings reactions.
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-300">
          StockVision AI connects live Yahoo Finance quotes with backend anomaly detection so you can review real market signals for megacap tech, EVs, and macro-sensitive names.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/dashboard" className="inline-flex items-center justify-center rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">
            Open Dashboard
          </Link>
          <Link to="/machine-learning" className="inline-flex items-center justify-center rounded-2xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">
            Explore ML Pipeline
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow">
            <p className="text-sm text-slate-400">Market coverage</p>
            <p className="mt-2 text-2xl font-semibold text-white">5 major tech leaders</p>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow">
            <p className="text-sm text-slate-400">Anomaly accuracy</p>
            <p className="mt-2 text-2xl font-semibold text-white">94.2%</p>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow">
            <p className="text-sm text-slate-400">Latency</p>
            <p className="mt-2 text-2xl font-semibold text-white"><span className="text-sky-300"><span>~</span>2s</span></p>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow">
            <p className="text-sm text-slate-400">Trusted by</p>
            <p className="mt-2 text-2xl font-semibold text-white">120+ analysts</p>
          </div>
        </div>
      </motion.div>

      <motion.section initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} className="rounded-[2rem] border border-slate-800/90 bg-slate-900/80 p-8 shadow-glow backdrop-blur">
        <div className="flex items-center justify-between gap-4 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-sky-300">Live insight</p>
            <h2 className="text-2xl font-semibold text-white">Weekly momentum overview</h2>
          </div>
          <span className="rounded-full bg-slate-950/80 px-4 py-2 text-sm font-semibold text-sky-200">+4.8%</span>
        </div>
        <div className="h-[340px] rounded-[2rem] bg-slate-950/70 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="trend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '16px' }} />
              <Area type="monotone" dataKey="price" stroke="#38bdf8" fill="url(#trend)" strokeWidth={3} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-400">Highest weekly price</p>
            <p className="mt-2 text-2xl font-semibold text-white">${Math.max(...chartData.map((item) => item.price))}</p>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4">
            <p className="text-sm text-slate-400">Average daily volume</p>
            <p className="mt-2 text-2xl font-semibold text-white">{Math.round(chartData.reduce((sum, item) => sum + item.volume, 0) / chartData.length)}M</p>
          </div>
        </div>
      </motion.section>
    </section>

    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <motion.div key={feature.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur transition hover:-translate-y-1">
            <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm text-slate-400">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6">
        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Top gainers</h3>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">Live</span>
          </div>
          <div className="space-y-4">
            {topGainers.slice(0, 3).map((stock) => (
              <div key={stock.id} className="rounded-3xl bg-slate-950/70 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{stock.symbol}</p>
                    <p className="text-xs text-slate-400">{stock.name}</p>
                  </div>
                  <p className="text-sm font-bold text-emerald-300">{stock.change}</p>
                </div>
                <p className="mt-3 text-sm text-slate-400">Current price: ${stock.price}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Anomaly alerts</h3>
            <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-red-300">AI</span>
          </div>
          <div className="space-y-4">
            {anomalyStocks.slice(0, 3).map((stock) => (
              <div key={stock.id} className="rounded-3xl bg-red-950/10 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-red-200">{stock.symbol}</p>
                    <p className="text-xs text-slate-400">{stock.name}</p>
                  </div>
                  <p className="text-sm font-bold text-red-300">{stock.change}</p>
                </div>
                <p className="mt-3 text-sm text-slate-400">{stock.note}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </section>
  </main>
  );
};

export default Home;
