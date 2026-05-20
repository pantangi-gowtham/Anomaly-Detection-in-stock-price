const AnalyticsCard = ({ title, value }) => (
  <div className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-glow backdrop-blur transition hover:-translate-y-1 hover:border-sky-400/50">
    <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{title}</p>
    <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
  </div>
);

export default AnalyticsCard;
