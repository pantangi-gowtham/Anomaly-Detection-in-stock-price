import { motion } from 'framer-motion';

const steps = ['Data Collection', 'Data Preprocessing', 'Feature Engineering', 'Model Training', 'Anomaly Prediction', 'Visualization'];
const algorithms = [
  { name: 'Isolation Forest', description: 'Detect anomalies by isolating unusual data points.' },
  { name: 'Random Forest', description: 'Analyze stock trends with ensemble learning.' },
  { name: 'K-Means Clustering', description: 'Group similar stock movement patterns.' }
];

const MachineLearning = () => (
  <main className="mx-auto max-w-7xl px-6 py-12">
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-8 shadow-glow backdrop-blur">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Machine Learning</p>
        <h1 className="text-3xl font-semibold text-white">Machine Learning Workflow</h1>
        <p className="text-slate-400">Explore the end-to-end ML pipeline used to identify anomalies in stock prices.</p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <div key={step} className="rounded-3xl border border-slate-800/90 bg-slate-950/80 p-6 text-slate-200">
            <span className="mb-3 inline-block rounded-full bg-sky-500/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-sky-200">Step {index + 1}</span>
            <h3 className="text-lg font-semibold text-white">{step}</h3>
          </div>
        ))}
      </div>
    </motion.section>
    <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mt-10 grid gap-6 md:grid-cols-3">
      {algorithms.map((algo) => (
        <div key={algo.name} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-glow backdrop-blur transition hover:-translate-y-1">
          <h2 className="text-xl font-semibold text-white">{algo.name}</h2>
          <p className="mt-3 text-slate-400">{algo.description}</p>
        </div>
      ))}
    </motion.section>
  </main>
);

export default MachineLearning;
