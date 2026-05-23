import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

const renderTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const item = payload[0].payload;

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950/95 p-4 text-sm text-slate-100 shadow-xl">
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-sky-300">{label}</p>
      <p>
        Close: <span className="font-semibold text-white">${item.close}</span>
      </p>
      <p>
        Volume: <span className="font-semibold text-slate-200">{item.volume?.toLocaleString?.() ?? 'N/A'}</span>
      </p>
      {item.anomaly && (
        <p className="mt-2 rounded-full bg-red-500/10 px-2 py-1 text-xs text-red-300">Anomaly detected</p>
      )}
    </div>
  );
};

const StockChart = ({ data = [], symbol = 'AAPL' }) => {
  const chartData = data.map((item) => ({
    ...item,
    displayDate: item.date?.slice(5, 10) || item.date,
  }));

  const anomalyCount = chartData.filter((item) => item.anomaly).length;
  const averageVolume = chartData.length
    ? Math.round(chartData.reduce((sum, item) => sum + (item.volume || 0), 0) / chartData.length / 1000) / 10
    : 0;

  if (!data.length) {
    return (
      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
        <div className="text-center text-slate-400">No chart data available for {symbol}</div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Stock data</p>
          <h2 className="text-xl font-semibold text-white">{symbol} price and volume overview</h2>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-slate-300">
          <span className="rounded-full bg-slate-800/80 px-3 py-2">{symbol}</span>
          <span className="rounded-full bg-slate-800/80 px-3 py-2">Anomalies: {anomalyCount}</span>
          <span className="rounded-full bg-slate-800/80 px-3 py-2">Avg. volume: {averageVolume}K</span>
        </div>
      </div>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 24, bottom: 10, left: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#0f172a" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1e293b" strokeDasharray="4 4" />
            <XAxis dataKey="displayDate" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
            <Tooltip content={renderTooltip} cursor={{ stroke: '#0ea5e9', opacity: 0.2 }} />
            <Area yAxisId="left" type="monotone" dataKey="close" stroke="#38bdf8" fill="url(#priceGradient)" strokeWidth={3} dot={false} />
            <Bar yAxisId="right" dataKey="volume" barSize={18} fill="#475569" opacity={0.4} />
            <Scatter yAxisId="left" data={chartData.filter((item) => item.anomaly)} fill="#fb7185" shape="circle" name="Anomaly" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StockChart;
