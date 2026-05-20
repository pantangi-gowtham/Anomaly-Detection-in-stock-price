import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';

import AnalyticsCard from '../components/AnalyticsCard';
import Sidebar from '../components/Sidebar';
import SearchBar from '../components/SearchBar';
import StockCard from '../components/StockCard';
import { analyticsCards, companies, stockHistory } from '../data/mockData';

const stockTrendData = stockHistory.slice(-7).map((item) => ({
  day: item.date.slice(5),
  price: item.price,
  volume: Math.round(item.volume / 1000000),
}));

const anomalyData = stockHistory.map((item, index) => ({
  time: item.date,
  anomaly: item.anomaly ? Math.round(item.volume / 10000000) + 5 : Math.round(item.volume / 15000000),
}));

const Dashboard = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 xl:grid-cols-[1.7fr_0.8fr]"
        >
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            {/* HERO */}
            <div className="relative overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-xl">
              <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-sky-500/20 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />

              <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.4em] text-sky-400">
                    AI Stock Dashboard
                  </p>

                  <h1 className="max-w-2xl text-4xl font-bold leading-tight">
                    Real-Time Stock Analytics &
                    <span className="bg-gradient-to-r from-sky-400 to-purple-400 bg-clip-text text-transparent">
                      {' '}
                      Anomaly Detection
                    </span>
                  </h1>

                  <p className="mt-4 max-w-xl text-slate-400">
                    Monitor live market trends, visualize AI predictions,
                    analyze anomalies, and gain actionable insights through
                    interactive charts.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button className="rounded-2xl bg-sky-500 px-5 py-3 text-sm font-medium transition hover:bg-sky-400">
                    Live Market
                  </button>

                  <button className="rounded-2xl border border-slate-700 bg-slate-800/70 px-5 py-3 text-sm font-medium transition hover:bg-slate-700">
                    Export Report
                  </button>
                </div>
              </div>
            </div>

            {/* ANALYTICS */}
            <div className="grid gap-6 md:grid-cols-3">
              {analyticsCards.map((card) => (
                <motion.div
                  whileHover={{ y: -4 }}
                  key={card.title}
                  className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg backdrop-blur"
                >
                  <AnalyticsCard
                    title={card.title}
                    value={card.value}
                  />
                </motion.div>
              ))}
            </div>

            {/* STOCK CARDS */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-2xl font-semibold">
                  Live Stock Prices
                </h2>

                <button className="text-sm text-sky-400 hover:text-sky-300">
                  View all →
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {companies.map((company) => (
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    key={company.id}
                  >
                    <StockCard company={company} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* STOCK TREND CHART */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">
                    Weekly Market Trend
                  </h2>
                  <p className="text-sm text-slate-400">
                    Price movement and trading activity
                  </p>
                </div>

                <div className="rounded-xl bg-slate-800 px-4 py-2 text-sm text-sky-300">
                  +12.8%
                </div>
              </div>

              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stockTrendData}>
                    <defs>
                      <linearGradient id="price" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.5} />
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#1e293b"
                    />

                    <XAxis dataKey="day" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: '16px',
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#38bdf8"
                      fill="url(#price)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* ANOMALY + VOLUME */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* ANOMALY CHART */}
              <div className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
                <h2 className="mb-1 text-xl font-semibold">
                  Anomaly Detection
                </h2>

                <p className="mb-6 text-sm text-slate-400">
                  AI-detected unusual market spikes
                </p>

                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={anomalyData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#1e293b"
                      />

                      <XAxis dataKey="time" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />

                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          border: '1px solid #334155',
                          borderRadius: '16px',
                        }}
                      />

                      <Line
                        type="monotone"
                        dataKey="anomaly"
                        stroke="#ef4444"
                        strokeWidth={3}
                        dot={{ r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* VOLUME CHART */}
              <div className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6">
                <h2 className="mb-1 text-xl font-semibold">
                  Trading Volume
                </h2>

                <p className="mb-6 text-sm text-slate-400">
                  Daily market participation overview
                </p>

                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stockTrendData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#1e293b"
                      />

                      <XAxis dataKey="day" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />

                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          border: '1px solid #334155',
                          borderRadius: '16px',
                        }}
                      />

                      <Bar
                        dataKey="volume"
                        radius={[10, 10, 0, 0]}
                        fill="#8b5cf6"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <SearchBar />
            </motion.div>

            <Sidebar />

            {/* INSIGHTS */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-[30px] border border-slate-800 bg-slate-900/80 p-6"
            >
              <h2 className="text-xl font-semibold">
                AI Market Insights
              </h2>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="text-sm font-medium text-sky-400">
                    Bullish Momentum
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    NVIDIA and Apple show strong upward momentum with increasing
                    trading volume.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="text-sm font-medium text-red-400">
                    High Volatility
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    Tesla experienced rapid fluctuations detected by the anomaly
                    model.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/70 p-5">
                  <p className="text-sm font-medium text-purple-400">
                    ML Prediction
                  </p>

                  <p className="mt-2 text-sm text-slate-400">
                    AI forecasts indicate a 7% probability of unusual market
                    activity within the next 24 hours.
                  </p>
                </div>
              </div>
            </motion.div>
          </aside>
        </motion.section>
      </div>
    </main>
  );
};

export default Dashboard;