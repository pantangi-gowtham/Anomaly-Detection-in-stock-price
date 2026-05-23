import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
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
      <p>Close: <span className="font-semibold text-white">${item.close}</span></p>
      <p>Volume: <span className="font-semibold text-slate-200">{item.volume?.toLocaleString?.() ?? 'N/A'}</span></p>
      {item.anomaly && <p className="mt-2 rounded-full bg-red-500/10 px-2 py-1 text-xs text-red-300">Anomaly detected</p>}
    </div>
  );
};

const AnomalyGraph = ({ data = [], symbol = 'Stock' }) => {
  const chartData = data.map((item) => ({
    ...item,
    label: item.date?.slice(5, 10) || item.date,
  }));

  if (!chartData.length) {
    return (
      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
        <div className="text-center text-slate-400">No anomaly history available for {symbol}</div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Anomaly insights</p>
        <h2 className="text-xl font-semibold text-white">{symbol} anomaly visibility</h2>
        <p className="mt-2 text-sm text-slate-400">View abnormal price points identified by the backend model.</p>
      </div>
      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="#1e293b" strokeDasharray="4 4" />
            <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
            <Tooltip content={renderTooltip} cursor={{ stroke: '#0ea5e9', opacity: 0.2 }} />
            <Line type="monotone" dataKey="close" stroke="#38bdf8" strokeWidth={3} dot={false} />
            <Scatter data={chartData.filter((item) => item.anomaly)} fill="#fb7185" shape="circle" />
            {chartData.filter((item) => item.anomaly).map((item) => (
              <ReferenceDot
                key={`${item.date}-${item.close}`}
                x={item.label}
                y={item.close}
                r={6}
                fill="#fb7185"
                stroke="#f87171"
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnomalyGraph;
