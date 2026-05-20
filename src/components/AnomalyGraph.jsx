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
import { stockHistory } from '../data/mockData';

const renderTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const item = payload[0].payload;

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950/95 p-4 text-sm text-slate-100 shadow-xl">
      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-sky-300">{label}</p>
      <p>Price: <span className="font-semibold text-white">${item.price}</span></p>
      <p>Volume: <span className="font-semibold text-slate-200">{item.volume.toLocaleString()}</span></p>
      {item.anomaly && <p className="mt-2 rounded-full bg-red-500/10 px-2 py-1 text-xs text-red-300">Anomaly detected</p>}
      {item.duplicate && <p className="mt-2 rounded-full bg-sky-500/10 px-2 py-1 text-xs text-sky-300">Duplicate entry</p>}
    </div>
  );
};

const AnomalyGraph = () => (
  <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur">
    <div className="mb-5">
      <p className="text-xs uppercase tracking-[0.3em] text-sky-300">Anomaly insights</p>
      <h2 className="text-xl font-semibold text-white">Anomaly and duplicate visibility</h2>
      <p className="mt-2 text-sm text-slate-400">View abnormal price points and duplicate dataset entries in the same chart.</p>
    </div>
    <div className="h-[360px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={stockHistory} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="#1e293b" strokeDasharray="4 4" />
          <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickLine={false} axisLine={false} />
          <Tooltip content={renderTooltip} cursor={{ stroke: '#0ea5e9', opacity: 0.2 }} />
          <Line type="monotone" dataKey="price" stroke="#38bdf8" strokeWidth={3} dot={false} />
          <Scatter data={stockHistory.filter((item) => item.duplicate)} fill="#22d3ee" shape="diamond" />
          {stockHistory.filter((item) => item.anomaly).map((item) => (
            <ReferenceDot key={`${item.date}-${item.price}`} x={item.date} y={item.price} r={6} fill="#fb7185" stroke="#f87171" />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default AnomalyGraph;
