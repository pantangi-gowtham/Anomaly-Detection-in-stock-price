import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { analyticsCards, stockHistory, topGainers, anomalyStocks } from '../data/mockData';
import AnalyticsCard from '../components/AnalyticsCard';

const features = [
  { title: 'Real-Time Market Insights', description: 'Stay ahead with continuous stock trend monitoring and live anomaly alerts.' },
  { title: 'AI Anomaly Detection', description: 'Leverage machine learning to flag irregular price movements instantly.' },
  { title: 'Custom Stock Signals', description: 'Prioritize top gainers, high-volume movers, and suspicious price spikes.' },
  { title: 'Responsive Analytics', description: 'Beautiful charts and data panels optimized for desktop and mobile.' }
];

const chartData = stockHistory.slice(-7).map((row) => ({
  date: row.date.slice(5),
  price: row.price,
  volume: Math.round(row.volume / 1000000)
}));

const Home = () => (
  <main className="mx-auto max-w-7xl px-6 py-12">
    <section className="grid gap-12 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
      <motion.div initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
        <span className="inline-flex rounded-full bg-sky-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">
          AI stock intelligence
        </span>
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          Discover stock anomalies before the market moves.
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-300">
          StockVision AI blends financial analytics and machine learning to surface unusual stock behavior, identify emerging momentum, and help investors make smarter decisions.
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
                  <span className="rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300">Alert</span>
                </div>
                <p className="mt-3 text-sm text-slate-400">Current price: ${stock.price}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </section>
  </main>
);

export default Home;
